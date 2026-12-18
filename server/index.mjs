// Servidor para o dia a dia: app já compilado (dist/) + API, tudo em http://localhost:4310
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { dirname, extname, join, normalize, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { manipular, ARQUIVO } from './api.mjs'

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), '../dist')
const PORTA = Number(process.env.PORT ?? 4310)
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.ico': 'image/x-icon' }

createServer(async (req, res) => {
  if (await manipular(req, res)) return
  const caminho = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname))
  const arquivo = join(DIST, caminho === '/' || caminho.endsWith('/') ? caminho + 'index.html' : caminho)
  if (arquivo !== DIST && !arquivo.startsWith(DIST + sep)) { res.writeHead(403); return res.end() }
  try {
    const dados = await readFile(arquivo)
    res.writeHead(200, { 'content-type': TIPOS[extname(arquivo)] ?? 'application/octet-stream' })
    res.end(dados)
  } catch { res.writeHead(404); res.end('não encontrado') }
}).listen(PORTA, '127.0.0.1', () => {
  console.log(`Gabba em http://localhost:${PORTA}\nHistórico em ${ARQUIVO}`)
})
