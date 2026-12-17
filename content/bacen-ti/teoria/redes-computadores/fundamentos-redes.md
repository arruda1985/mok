---
status: revisado
fontes:
  - RFC 1918 (Address Allocation for Private Internets) | https://www.rfc-editor.org/rfc/rfc1918
  - RFC 1122 (Requirements for Internet Hosts) | https://www.rfc-editor.org/rfc/rfc1122
  - RFC 3022 (Traditional NAT) | https://www.rfc-editor.org/rfc/rfc3022
  - RFC 6890 (Special-Purpose IP Address Registries) | https://www.rfc-editor.org/rfc/rfc6890
  - ITU-T X.200 (Modelo de referência OSI) | https://www.itu.int/rec/T-REC-X.200
---
## Resumo

Fundamentos: modelos em camadas (**OSI** com 7 camadas; **TCP/IP** com 4/5), topologias, classificação de redes (PAN, LAN, MAN, WAN), comutação (circuitos × pacotes), endereçamento IPv4/IPv6, sub-redes/CIDR, endereços privados (RFC 1918) e **NAT**.

## Conceitos

- **OSI** (de baixo para cima): 1 Física, 2 Enlace, 3 **Rede** (IP, ICMP, roteamento), 4 **Transporte** (TCP, UDP), 5 Sessão, 6 Apresentação, 7 Aplicação. **TCP/IP**: Acesso à rede/enlace, Internet, Transporte, Aplicação.
- **PDUs**: bits (física), quadro (enlace), pacote/datagrama (rede), segmento (TCP)/datagrama (UDP), mensagem (aplicação).
- **Topologias**: barramento, anel, estrela, árvore, malha. **Malha completa (full-mesh)** com *n* nós: **n(n−1)/2** enlaces (cada nó com n−1 portas).
- **Endereços privados (RFC 1918)**: **10.0.0.0/8** (10.0.0.0–10.255.255.255, ~16,7 milhões), **172.16.0.0/12** (172.16.0.0–172.31.255.255, ~1 milhão), **192.168.0.0/16** (65.536). Outros especiais: 127.0.0.0/8 (loopback), 169.254.0.0/16 (link-local), 100.64.0.0/10 (CGNAT).
- **NAT/NAPT** (RFC 3022): traduz endereços privados para públicos; NAPT/PAT usa portas para multiplexar vários hosts em um IP.
- **CIDR**: prefixo /n → 2^(32−n) endereços (2^(32−n) − 2 hosts utilizáveis em sub-rede tradicional). Classes históricas A (/8), B (/16), C (/24), D (multicast 224/4), E (reservado).
- **IPv6**: 128 bits, notação hexadecimal com `::`; sem broadcast (usa multicast); cabeçalho fixo de 40 bytes com cabeçalhos de extensão; NDP substitui ARP.
- **TCP** (orientado a conexão, confiável, *3-way handshake*, controle de fluxo e congestionamento) × **UDP** (sem conexão, sem garantia, baixo overhead).
- **Portas bem conhecidas**: 20/21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 67/68 DHCP, 80 HTTP, 110 POP3, 143 IMAP, 161/162 SNMP, 443 HTTPS, 3389 RDP.
- **Métricas**: largura de banda, vazão (*throughput*), latência, *jitter*, perda.

## O que a banca cobra

- **STN 2024 q.8** — faixa privada com **mais** endereços = **10.0.0.0–10.255.255.255/8** (**D**). Distratores: 127.x (loopback), 172.16/12, 192.168/16, 194.24.16.0/20 (público).
- **STN 2024 q.52** — full-mesh com 28 computadores: 28×27/2 = **378** conexões (**D**).
- **STN 2024 q.53** — no OSI, IP e TCP pertencem às camadas **Rede e Transporte** (**C**).

## Pegadinhas

- Full-mesh: não esquecer de dividir por 2 (28×27 = 756 seria contar cada enlace duas vezes).
- 127.0.0.0/8 é loopback, não privada para NAT.
- 172.16/12 vai até **172.31**, não 172.16.255.255.
- ICMP é camada de rede (mesmo sendo encapsulado no IP); ARP é tratado como enlace/"2,5".
