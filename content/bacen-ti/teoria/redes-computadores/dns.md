---
status: revisado
fontes:
  - RFC 1034 (Domain Names – Concepts and Facilities) | https://www.rfc-editor.org/rfc/rfc1034
  - RFC 1035 (Domain Names – Implementation and Specification) | https://www.rfc-editor.org/rfc/rfc1035
  - RFC 6891 (EDNS(0)) | https://www.rfc-editor.org/rfc/rfc6891
  - RFC 7766 (DNS Transport over TCP) | https://www.rfc-editor.org/rfc/rfc7766
  - RFC 4033 (DNSSEC Introduction) | https://www.rfc-editor.org/rfc/rfc4033
---
## Resumo

DNS é um banco de dados **distribuído e hierárquico** (árvore invertida a partir da raiz ".") que mapeia nomes em registros (IP, servidores de e-mail etc.). O espaço de nomes é dividido em **zonas** delegadas a servidores **autoritativos**; *resolvers* recursivos fazem a busca e mantêm cache (TTL). Usa porta **53**, **UDP** para consultas comuns e **TCP** para transferência de zona e respostas grandes/truncadas.

## Conceitos

- **Hierarquia**: raiz → TLDs (gTLD `.com`, ccTLD `.br`) → domínios de 2º nível → subdomínios. **FQDN**: nome completo até a raiz (ex.: `www.bcb.gov.br.`) — inclui **todos** os níveis.
- **Limites (RFC 1035)**: rótulo ≤ **63** octetos; nome ≤ **255** octetos; mensagem UDP ≤ **512** octetos (sem EDNS); TTL inteiro de 32 bits. Comparações de nomes **não diferenciam maiúsculas/minúsculas**. Livros (Forouzan) citam árvore com no máximo **128 níveis** (0 a 127) — consequência dos 255 octetos.
- **Transporte**: UDP/53 recomendado para consultas; resposta > 512 bytes → bit **TC** (truncado) e cliente repete via **TCP**; **EDNS(0)** permite UDP maior; transferência de zona (AXFR/IXFR) usa TCP. RFC 7766 tornou o suporte a TCP obrigatório.
- **Resolução recursiva**: o cliente pede a um servidor que resolve tudo e devolve a resposta final. **Iterativa**: cada servidor consultado devolve a melhor referência (próximo servidor) e quem pergunta segue consultando.
- **Registros (RR)**: A (IPv4), AAAA (IPv6), CNAME (apelido), MX (e-mail, com preferência), NS (servidor autoritativo), PTR (reverso, `in-addr.arpa`/`ip6.arpa`), SOA (início de autoridade, serial, timers), TXT (SPF, DKIM, DMARC), SRV, CAA. Mensagens DNS: **consulta e resposta** usam o mesmo formato (cabeçalho, pergunta, resposta, autoridade, adicional).
- **Servidores**: primário/mestre e secundário/escravo (cópias via transferência de zona), cache-only, *forwarders*; 13 identidades de servidores raiz (A–M) com anycast.
- **Segurança**: *cache poisoning*, amplificação DDoS, tunelamento DNS; **DNSSEC** (assinaturas RRSIG, DNSKEY, DS — integridade/autenticidade, **sem** confidencialidade); DoT (853) e DoH (443) para privacidade.

## O que a banca cobra

- **TCE-GO 2024 q.80** — correta: DNS é árvore invertida com raiz no topo e **máximo de 128 níveis** (**E**). Erradas: "dois tipos de registros (consulta e resposta)" (são tipos de **mensagem**; registros são A, MX...); B descreve resolução **recursiva**, não iterativa; FQDN **inclui** todos os níveis; limite do UDP é **512** bytes, não 1024.
- **STN 2024 q.13** — esquema hierárquico de nomes que **não podem exceder 255 caracteres** (**B**). Erradas: usa TCP para converter nomes (usa principalmente UDP); banco **centralizado** (é distribuído); zonas **superpostas** e sensível a maiúsculas (zonas não se sobrepõem; é case-insensitive); mapeia nome a número de série da placa de rede (mapeia a IP).

## Pegadinhas

- Recursiva = servidor faz o trabalho; iterativa = cliente segue as referências.
- DNS é **case-insensitive**; distribuído (não centralizado).
- 512 bytes (UDP clássico), 63 por rótulo, 255 por nome.
- MX aponta para **nome** de host, não IP; CNAME não pode coexistir com outros registros no mesmo nome.
