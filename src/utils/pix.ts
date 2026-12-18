// Pix estático ("copia e cola" / QR): BR Code do Banco Central, sem valor definido (quem paga digita).
const campo = (id: string, v: string) => id + String(v.length).padStart(2, '0') + v
// o padrão só aceita ASCII; nome e cidade em maiúsculas, sem acento
const limpa = (s: string, max: number) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9 ]/g, '').trim().slice(0, max)

/** CRC16/CCITT-FALSE (poly 0x1021, início 0xFFFF), em hexadecimal maiúsculo de 4 dígitos. */
export function crc16(s: string) {
  let c = 0xffff
  for (let i = 0; i < s.length; i++) {
    c ^= s.charCodeAt(i) << 8
    for (let j = 0; j < 8; j++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xffff : (c << 1) & 0xffff
  }
  return c.toString(16).toUpperCase().padStart(4, '0')
}

export function payloadPix(chave: string, nome: string, cidade: string) {
  const base =
    campo('00', '01') + // versão do BR Code
    campo('01', '11') + // 11 = reutilizável
    campo('26', campo('00', 'br.gov.bcb.pix') + campo('01', chave.trim())) +
    campo('52', '0000') + // categoria
    campo('53', '986') + // BRL
    campo('58', 'BR') +
    campo('59', limpa(nome, 25)) +
    campo('60', limpa(cidade, 15)) +
    campo('62', campo('05', '***')) + // sem identificador
    '6304'
  return base + crc16(base)
}
