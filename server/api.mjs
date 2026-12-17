// API local do histórico: um arquivo SQLite no seu computador (dados/mok.db). Sem rede, sem conta.
import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const ARQUIVO = process.env.MOK_DB ?? resolve(RAIZ, 'dados/mok.db')
mkdirSync(dirname(ARQUIVO), { recursive: true })

const db = new DatabaseSync(ARQUIVO)
db.exec(`
  pragma journal_mode = wal;
  create table if not exists tentativas (
    sessao text not null, qid text not null, ts integer not null,
    resp text, correta integer,
    primary key (sessao, qid, ts)
  );
  create table if not exists sessoes (id text primary key, dados text not null);
  create table if not exists marcadas (qid text primary key, ts integer not null);
  create index if not exists tentativas_qid on tentativas (qid);
`)

const inserirT = db.prepare('insert or ignore into tentativas (sessao, qid, ts, resp, correta) values (?, ?, ?, ?, ?)')
const inserirS = db.prepare('insert or ignore into sessoes (id, dados) values (?, ?)')

function lerCorpo(req) {
  return new Promise((ok, erro) => {
    let n = 0; const partes = []
    req.on('data', (c) => { n += c.length; if (n > 50e6) { erro(new Error('grande demais')); req.destroy() } else partes.push(c) })
    req.on('end', () => ok(Buffer.concat(partes).toString()))
    req.on('error', erro)
  })
}
const json = (res, status, corpo) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(corpo)) }

/** Aceita só pedidos vindos do próprio computador e da própria página (um site qualquer não consegue ler nem gravar). */
function permitido(req) {
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/
  if (!local.test(req.headers.host ?? '')) return false
  const origem = req.headers.origin
  if (origem && !local.test(origem.replace(/^https?:\/\//, ''))) return false
  return req.method === 'GET' || req.headers['x-mok'] === '1'
}

/** Devolve true se a rota era da API. */
export async function manipular(req, res) {
  const url = new URL(req.url ?? '/', 'http://localhost')
  if (!url.pathname.startsWith('/api/')) return false
  try {
    if (!permitido(req)) return json(res, 403, { erro: 'proibido' }), true
    if (url.pathname === '/api/ping') return json(res, 200, { ok: true, arquivo: ARQUIVO }), true
    if (url.pathname === '/api/historico') {
      if (req.method === 'GET') {
        const tentativas = db.prepare('select sessao, qid, ts, resp, correta from tentativas order by ts').all()
          .map((t) => ({ ...t, correta: t.correta === null ? null : !!t.correta }))
        const sessoes = db.prepare('select dados from sessoes').all().map((s) => JSON.parse(s.dados))
        return json(res, 200, { tentativas, sessoes }), true
      }
      if (req.method === 'POST') {
        const { tentativas = [], sessoes = [] } = JSON.parse(await lerCorpo(req))
        db.exec('begin')
        try {
          for (const t of tentativas) inserirT.run(t.sessao, t.qid, t.ts, t.resp ?? null, t.correta === null || t.correta === undefined ? null : t.correta ? 1 : 0)
          for (const s of sessoes) inserirS.run(s.id, JSON.stringify(s))
          db.exec('commit')
        } catch (e) { db.exec('rollback'); throw e }
        return json(res, 200, { ok: true }), true
      }
      if (req.method === 'DELETE') {
        db.exec('delete from tentativas; delete from sessoes;')
        return json(res, 200, { ok: true }), true
      }
    }
    if (url.pathname === '/api/marcadas') {
      if (req.method === 'GET') return json(res, 200, { qids: db.prepare('select qid from marcadas order by ts').all().map((r) => r.qid) }), true
      if (req.method === 'POST') {
        const { qid, marcada } = JSON.parse(await lerCorpo(req))
        if (typeof qid !== 'string' || !qid) return json(res, 400, { erro: 'qid inválido' }), true
        if (marcada) db.prepare('insert or ignore into marcadas (qid, ts) values (?, ?)').run(qid, Date.now())
        else db.prepare('delete from marcadas where qid = ?').run(qid)
        return json(res, 200, { ok: true }), true
      }
    }
    return json(res, 404, { erro: 'não encontrado' }), true
  } catch (e) {
    console.error(e)
    return json(res, 500, { erro: 'falha' }), true
  }
}

/** Cópia consistente do banco (pode ser feita com o app aberto). */
export function backup(destino) { db.exec(`vacuum into '${destino.replaceAll("'", "''")}'`) }
