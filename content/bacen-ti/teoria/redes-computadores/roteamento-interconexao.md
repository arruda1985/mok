---
status: revisado
fontes:
  - RFC 2328 (OSPF Version 2) | https://www.rfc-editor.org/rfc/rfc2328
  - RFC 4271 (BGP-4) | https://www.rfc-editor.org/rfc/rfc4271
  - RFC 2453 (RIP Version 2) | https://www.rfc-editor.org/rfc/rfc2453
  - RFC 2236 (IGMPv2) | https://www.rfc-editor.org/rfc/rfc2236
  - RFC 3376 (IGMPv3) | https://www.rfc-editor.org/rfc/rfc3376
---
## Resumo

Roteadores (camada 3) encaminham pacotes por tabelas de roteamento, preenchidas estaticamente ou por **protocolos de roteamento**. A Internet é um conjunto de **sistemas autônomos (AS)**: dentro do AS usam-se **IGPs** (RIP — vetor de distância; **OSPF**/IS-IS — estado de enlace; EIGRP), entre ASes usa-se o **EGP BGP-4** (vetor de caminho, baseado em **políticas**). Multicast usa **IGMP** (host ↔ roteador) e PIM (entre roteadores). Interconexão: hub (física), ponte/switch (enlace), roteador (rede), gateway (aplicação).

## Conceitos

- **Dispositivos × camada**: repetidor/**hub** (física, regenera sinal); **ponte/switch** (enlace, MAC); **roteador** e switch L3 (rede, IP); gateway de aplicação/proxy (aplicação).
- **Vetor de distância** (RIP, métrica = saltos, máx. 15; troca tabela completa com vizinhos; Bellman-Ford; problema de contagem ao infinito — mitigado com *split horizon*, *poison reverse*). **Estado de enlace** (**OSPF**, IS-IS: cada roteador inunda LSAs, monta mapa completo e roda **Dijkstra/SPF**; áreas com *backbone* área 0; métrica = custo; converge rápido). **Vetor de caminho** (**BGP**: anuncia o caminho de ASes — AS_PATH — evita laços; eBGP/iBGP sobre **TCP 179**; decisões por políticas/atributos como LOCAL_PREF, AS_PATH, MED).
- **IGP × EGP**: IGP otimiza métricas dentro de um AS; EGP (BGP) foi projetado para impor **políticas de roteamento** entre ASes (comerciais, políticas, de segurança).
- **Distância administrativa** (Cisco): conectado 0, estático 1, eBGP 20, OSPF 110, RIP 120 (valores de fabricante — não são padrão IETF).
- **Encaminhamento**: *longest prefix match*; rota padrão 0.0.0.0/0; TTL decrementado a cada salto; fragmentação no IPv4.
- **IGMP**: hosts informam a roteadores **vizinhos** os grupos multicast de que participam (o roteador mantém lista de grupos com membros por interface). Mensagens IGMPv2: Membership Query, v2 Membership Report, Leave Group. Enviadas com **TTL = 1** e opção Router Alert (RFC 2236). Relatório não solicitado ao entrar no grupo é repetido "uma ou duas vezes" após curtos intervalos (Robustness = 2). IGMPv3 adiciona filtro de origem (SSM); no IPv6 o equivalente é **MLD**.
- **Outros**: NAT, DHCP (relay), VRRP/HSRP (gateway redundante), MPLS (rótulos), ICMP (ping, traceroute).

## O que a banca cobra

- **TCE-GO 2024 q.75** — hub: **1 física**; roteador: **3 rede**; switch: **2 enlace**; ponte: **2 enlace** → **1–3–2–2** (**A**).
- **TCE-GO 2024 q.76** — I (IGP recomendado é BGP) **F** — BGP é EGP; II (OSPF é vetor de distância) **F** — é estado de enlace; III (EGPs foram projetados para impor políticas de roteamento entre ASes) **V** → **E** (III apenas).
- **TCE-GO 2024 q.74** (IGMP) — **anulada**. Itens: I (ajuda roteador multicast a manter lista de membros por interface) — conforme RFC, plausível; II (membership report enviado "duas vezes") — a RFC diz repetir "uma ou duas vezes"; III (TTL = 2) — **falso**, TTL é **1**. Ambiguidade de I/II provavelmente motivou a anulação (a confirmar).

## Pegadinhas

- BGP é o **único** EGP em uso na Internet; não é IGP.
- OSPF = estado de enlace (Dijkstra); RIP = vetor de distância (Bellman-Ford).
- IGMP opera só no **enlace local** (TTL 1); entre roteadores usa-se PIM.
- Ponte e switch são camada 2, mesmo que "interliguem LANs".
