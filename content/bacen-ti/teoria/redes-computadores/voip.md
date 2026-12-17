---
status: revisado
fontes:
  - RFC 3261 (SIP: Session Initiation Protocol) | https://www.rfc-editor.org/rfc/rfc3261
  - RFC 8866 (SDP: Session Description Protocol) | https://www.rfc-editor.org/rfc/rfc8866
  - RFC 3550 (RTP/RTCP) | https://www.rfc-editor.org/rfc/rfc3550
  - RFC 3711 (SRTP) | https://www.rfc-editor.org/rfc/rfc3711
  - ITU-T H.323 (Packet-based multimedia communications systems) | https://www.itu.int/rec/T-REC-H.323
---
## Resumo

**VoIP** transporta voz (e vídeo) sobre IP — aplicação de **áudio/vídeo interativo em tempo real**, sensível a atraso, *jitter* e perda. Separa-se **sinalização** (**SIP** — IETF; **H.323** — ITU-T) do **transporte de mídia** (**RTP/RTCP** sobre UDP; SRTP para segurança). Codecs (G.711, G.729, Opus) definem compressão; QoS (DiffServ/EF) prioriza o tráfego.

## Conceitos

- **SIP (RFC 3261)**: "protocolo de **controle da camada de aplicação** que pode estabelecer, modificar e encerrar sessões multimídia". Texto, estilo HTTP (requisição/resposta, códigos 1xx–6xx). Métodos básicos: **INVITE**, **ACK**, **BYE**, **CANCEL**, **REGISTER**, **OPTIONS** (extensões: INFO, UPDATE, SUBSCRIBE/NOTIFY, MESSAGE, REFER, PRACK). Elementos: **User Agent** (UAC/UAS), **proxy**, **registrar**, **redirect server**, B2BUA. Endereços `sip:usuario@dominio`. Portas padrão 5060 (UDP/TCP) e 5061 (TLS, URI `sips:`) (RFC 3261, 19.1.1).
- **SDP**: descreve a sessão (mídia, codec, IP/porta) no corpo das mensagens SIP (modelo oferta/resposta) — SIP **não** descreve a mídia.
- **H.323 (ITU-T)**: guarda-chuva de padrões para comunicação multimídia em redes de pacotes (H.225 sinalização/RAS, H.245 controle de mídia, codecs G.7xx/H.26x, RTP). Componentes (literatura): **terminais**, **gateways** (interligam à rede telefônica pública — PSTN), **gatekeepers** (admissão, tradução de endereços, banda) e **MCUs** (conferência).
- **RTP** (RFC 3550): transporta mídia com número de sequência e *timestamp* (reordenação, cálculo de jitter); normalmente sobre **UDP**; **RTCP** traz estatísticas de qualidade. **SRTP**: confidencialidade/autenticação da mídia.
- **Qualidade**: latência fim a fim recomendada < 150 ms (ITU-T G.114 — a confirmar), *jitter buffer*, perda; MOS (nota de qualidade). Atraso de pacotização e de codec.
- **Outros**: MGCP/Megaco-H.248 (controle de gateways de mídia), IAX (Asterisk), PBX IP, STUN/TURN/ICE (travessia de NAT), ENUM (número telefônico → URI via DNS).

## O que a banca cobra

- **TCE-GO 2024 q.78** — I (VoIP é aplicação de áudio e vídeo interativo em tempo real) **V**; II (SIP é protocolo da camada de **transporte**) **F** — é de **aplicação**; III (H.323 é padrão ITU que permite a um telefone da rede pública se comunicar com computador na Internet) **V** → **C** (I e III).

## Pegadinhas

- SIP é **aplicação** (sinalização), não transporte — ele **usa** UDP/TCP/TLS.
- SIP (IETF, texto) × H.323 (ITU-T, binário ASN.1).
- RTP usa UDP (não TCP) porque retransmitir voz atrasada não adianta.
- SIP sinaliza; RTP leva a voz; SDP descreve a mídia.
