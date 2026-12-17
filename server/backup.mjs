import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { ARQUIVO, backup } from './api.mjs'

const dir = resolve(dirname(ARQUIVO), 'backups')
mkdirSync(dir, { recursive: true })
const destino = resolve(dir, `mok-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.db`)
backup(destino)
console.log('Backup salvo em', destino)
