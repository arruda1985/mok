import type { IncomingMessage, ServerResponse } from 'node:http'
export const ARQUIVO: string
export function manipular(req: IncomingMessage, res: ServerResponse): Promise<boolean>
export function backup(destino: string): void
