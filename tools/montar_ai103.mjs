// Gera o pacote public/data/ai-103/ a partir de fontes/ai-103/questoes.json (questões autorais).
// Uso: node tools/montar_ai103.mjs && node tools/validar_pacote.mjs ai-103
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
const SAIDA = join(RAIZ, 'public/data/ai-103')
const fonte = JSON.parse(readFileSync(join(RAIZ, 'fontes/ai-103/questoes.json'), 'utf8'))
const PROVA = 'ai103-pratica-autoral'

// matérias = domínios do "skills measured" (16/04/2026); tópicos = subseções
const MATERIAS = {
  plan: { id: 'planejar-gerenciar', topicos: {
    'escolher-servicos': 'Escolher os serviços do Foundry para IA generativa e agentes',
    configurar: 'Configurar soluções no Foundry (infraestrutura, deployments, CI/CD)',
    gerenciar: 'Gerenciar, monitorar e proteger (cotas, custos, monitoramento, segurança)',
    'ia-responsavel': 'IA responsável em sistemas generativos e agentes' } },
  genai: { id: 'ia-generativa-agentes', topicos: {
    'apps-generativos': 'Aplicações generativas com Foundry (RAG, workflows, avaliação, SDKs)',
    agentes: 'Agentes no Foundry (ferramentas, memória, multi-agente, aprovações)',
    otimizar: 'Otimizar e operacionalizar (parâmetros, reflexão, observabilidade, orquestração)' } },
  vision: { id: 'visao-computacional', topicos: {
    geracao: 'Geração e edição de imagens e vídeos',
    multimodal: 'Compreensão multimodal (legendas, alt-text, Content Understanding, vídeo)',
    'responsavel-multimodal': 'IA responsável para conteúdo multimodal' } },
  text: { id: 'texto-fala', topicos: {
    'analise-texto': 'Análise de texto com modelos de linguagem e Foundry Tools',
    fala: 'Soluções de fala (STT, TTS, custom speech, tradução de fala)' } },
  extract: { id: 'extracao-informacao', topicos: {
    retrieval: 'Pipelines de recuperação e grounding (Azure AI Search)',
    'extracao-documentos': 'Extração de conteúdo de documentos (Content Understanding)' } },
}

// embaralhamento determinístico por questão (a fonte tem muitas respostas na opção "a")
function rng(seed) {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296 }
}
function embaralhar(xs, seed) {
  const r = rng(seed), a = [...xs]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1));[a[i], a[j]] = [a[j], a[i]] }
  return a
}
const LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
// o app mostra texto simples (só ``` vira bloco de código): tira **negrito**, *itálico* e `código`
const limpar = (t) => t?.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1$2').replace(/`([^`]+)`/g, '$1')

function converter(q, numero) {
  const base = {
    id: `ai103-${q.id}`, prova: PROVA, numero,
    topicos: [{ id: q.topico, confianca: 1 }],
    comando: null,
    enunciado: limpar(q.prompt) + (q.code ? `\n\n\`\`\`\n${q.code}\n\`\`\`` : ''),
    comentario: limpar(q.explanation) ?? null,
    referencias: q.references ?? [],
    status: 'ativa',
  }
  const letras = (opcoes) => { const m = {}; opcoes.forEach((o, i) => (m[o.id] = LETRAS[i])); return m }
  switch (q.type) {
    case 'single':
    case 'multiple': {
      const ops = q.shuffle === false ? q.options : embaralhar(q.options, q.id)
      const L = letras(ops)
      const alternativas = ops.map((o) => ({ letra: L[o.id], texto: limpar(o.text) }))
      if (q.type === 'single') return { ...base, tipo: 'multipla-escolha', alternativas, gabarito: L[q.answer] }
      return { ...base, tipo: 'multipla-resposta', alternativas, gabarito: q.answer.map((a) => L[a]).sort().join('') }
    }
    case 'yesno':
      return { ...base, tipo: 'sim-nao', alternativas: null,
        itens: q.statements.map((s, i) => ({ letra: String(i + 1), texto: limpar(s.text) })),
        gabarito: q.statements.map((s) => (s.answer ? 'S' : 'N')).join('') }
    case 'order': {
      const ops = embaralhar(q.items, q.id), L = letras(ops)
      return { ...base, tipo: 'sequencia', alternativas: ops.map((o) => ({ letra: L[o.id], texto: limpar(o.text) })),
        gabarito: q.answer.map((a) => L[a]).join('') }
    }
    case 'match': {
      const L = letras(q.options)
      return { ...base, tipo: 'associacao', alternativas: q.options.map((o) => ({ letra: L[o.id], texto: limpar(o.text) })),
        itens: q.targets.map((t, i) => ({ letra: String(i + 1), texto: limpar(t.text) })),
        gabarito: q.targets.map((t) => L[t.answer]).join('') }
    }
    default: throw new Error(`${q.id}: tipo ${q.type}`)
  }
}

const porMateria = {}
fonte.questions.forEach((q, i) => {
  const m = MATERIAS[q.domain]
  if (!m?.topicos[q.topico]) throw new Error(`${q.id}: domínio/tópico desconhecido ${q.domain}/${q.topico}`)
  ;(porMateria[m.id] ??= []).push(converter(q, i + 1))
})

const escrever = (rel, obj) => { const p = join(SAIDA, rel); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, JSON.stringify(obj, null, 1) + '\n') }

escrever('concurso.json', {
  id: 'ai-103',
  nome: 'AI-103 — Azure AI Apps and Agents (Microsoft)',
  orgao: 'Certificação Microsoft',
  banca: 'Microsoft',
  pontuacao: Object.fromEntries(['multipla-escolha', 'multipla-resposta', 'sim-nao', 'sequencia', 'associacao'].map((t) => [t, { acerto: 1, erro: 0, branco: 0 }])),
  escala: { maximo: 1000, aprovacao: 700, aviso: 'Estimativa linear. A Microsoft usa escala ponderada e pode dar crédito parcial; use como termômetro.' },
  proporcao: {
    titulo: 'Formato da prova AI-103',
    descricao: 'Proporcional aos pesos do skills measured: Planejar e gerenciar 25–30%, IA generativa e agentes 30–35%, Visão 10–15%, Texto e fala 10–15%, Extração 10–15%.',
    tamanhos: [20, 50],
    grupos: [
      { materias: ['planejar-gerenciar'], peso: 27.5 }, { materias: ['ia-generativa-agentes'], peso: 32.5 },
      { materias: ['visao-computacional'], peso: 12.5 }, { materias: ['texto-fala'], peso: 12.5 }, { materias: ['extracao-informacao'], peso: 12.5 },
    ],
  },
})
escrever('conhecimentos.json', {
  edital: { versao: 'skills-measured-2026-04-16', status: 'vigente', fonte: 'https://learn.microsoft.com/credentials/certifications/resources/study-guides/ai-103' },
  cargos: [{ id: 'ai-engineer', nome: 'Azure AI Apps and Agents Developer Associate' }],
  conhecimentos: [{
    id: 'skills-measured', nome: 'Skills measured', cargos: ['ai-engineer'],
    materias: fonte.domains.map((d) => ({
      id: MATERIAS[d.id].id, nome: `${d.name} (${d.weight})`,
      topicos: Object.entries(MATERIAS[d.id].topicos).map(([id, nome]) => ({ id, nome })),
    })),
  }],
})
escrever('provas.json', [{ id: PROVA, banca: 'Microsoft', orgao: 'Questões autorais (não oficiais)', ano: 2026, cargo: 'AI-103 prática', formato: 'misto' }])
for (const [m, questoes] of Object.entries(porMateria)) escrever(`materias/${m}/questoes.json`, { materia: m, questoes })

const tipos = {}; for (const q of Object.values(porMateria).flat()) tipos[q.tipo] = (tipos[q.tipo] ?? 0) + 1
console.log(`ai-103: ${fonte.questions.length} questões`, tipos)
