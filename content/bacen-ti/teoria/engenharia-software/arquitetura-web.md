---
status: revisado
fontes:
  - RFC 9113 — HTTP/2 | https://www.rfc-editor.org/rfc/rfc9113
  - RFC 6455 — WebSocket | https://www.rfc-editor.org/rfc/rfc6455
  - gRPC — conceitos principais | https://grpc.io/docs/what-is-grpc/core-concepts/
  - gRPC — introdução | https://grpc.io/docs/what-is-grpc/introduction/
  - RFC 6585 — HTTP 429 Too Many Requests | https://www.rfc-editor.org/rfc/rfc6585
---
## Resumo

Como uma requisição web funciona de ponta a ponta: HTTP/1.1 vs HTTP/2, protocolos de tempo real (WebSocket, gRPC), TLS, proxies, cache, DNS e balanceamento de carga — e como isso gera escalabilidade e tolerância a falhas.

## HTTP/1.1, HTTP/2 e HTTP/3

- **HTTP/1.1**: texto; conexões persistentes (*keep-alive*); admite *pipelining*, mas as respostas saem **em ordem**, então na prática cada conexão atende **uma requisição por vez** (*head-of-line blocking* na aplicação). Browsers abrem várias conexões em paralelo para contornar.
- **HTTP/2**: binário; **multiplexação** — várias requisições/respostas simultâneas (*streams*) em **uma única conexão TCP**; compressão de cabeçalhos (HPACK); *server push* (opcional na especificação, mas pouco usado e removido dos principais navegadores). Ainda sofre head-of-line blocking no nível do **TCP**.
- **HTTP/3**: roda sobre **QUIC (UDP)**, eliminando o head-of-line blocking do TCP; TLS 1.3 embutido.
- A semântica (métodos, status, cabeçalhos) é a mesma nas três versões.

## WebSocket

- Conexão **bidirecional e full-duplex** sobre uma única conexão TCP, iniciada por um *handshake* HTTP (`Upgrade: websocket`, resposta `101 Switching Protocols`).
- Orientado a **mensagens** (frames), não a fluxo de bytes — o TCP embaixo é que é fluxo de bytes. Esse detalhe já foi cobrado.
- Usos: chat, cotações em tempo real, notificações. Alternativas: *long polling*, *Server-Sent Events* (unidirecional servidor→cliente).

## gRPC

- Framework RPC do Google; contrato definido, **por padrão**, em **Protocol Buffers** (`.proto`), serialização binária compacta.
- Usa **HTTP/2** como transporte → multiplexação e *streaming* (unário, servidor, cliente e bidirecional).
- Geração de código para vários idiomas; muito usado entre microsserviços.

## TLS, proxy, cache e DNS

- **TLS** garante confidencialidade, integridade e autenticação do servidor (certificado); no **mTLS** o cliente também se autentica; HTTPS = HTTP sobre TLS.
- **Proxy direto (forward)**: age pelo cliente (filtragem, cache corporativo). **Proxy reverso**: age pelo servidor (balanceamento, terminação TLS, cache, WAF).
- **Cache**: `Cache-Control`, `ETag`/`If-None-Match` (resposta `304 Not Modified`), CDN.
- **DNS**: resolve nome → IP; registros A/AAAA, CNAME, MX, TXT; TTL controla o cache.

## Balanceamento de carga e tolerância a falhas

- Algoritmos: *round robin*, menos conexões, *hash* de IP (afinidade/sticky session), ponderado.
- **Camada 4** (TCP/UDP) vs **camada 7** (HTTP: roteia por URL, cabeçalho, cookie).
- **Health checks** retiram nós com falha do pool.
- Modos de alta disponibilidade: **ativo-ativo** (todos atendem) e **ativo-passivo / espera ativa (standby)** — o reserva só assume quando o principal falha. (Na literatura, *standby* se divide em *hot*, *warm* e *cold*; "espera ativa" corresponde a *hot standby*.)
- Escalabilidade **horizontal** (mais nós; exige aplicação *stateless* ou sessão externa) vs **vertical** (nó maior).
- O código padronizado para sinalizar *rate limiting* é o **HTTP 429** (RFC 6585), opcionalmente com `Retry-After`; seu uso é opcional (o servidor pode, por exemplo, derrubar a conexão) e a resposta não deve ser armazenada em cache.

## O que a banca cobra

- Diferença **WebSocket (mensagens)** vs **TCP (fluxo de bytes)** — questão trocou os termos.
- **HTTP/2 multiplexa** requisições numa conexão; HTTP/1 atende uma de cada vez por conexão — questão inverteu isso.
- **gRPC usa HTTP/2** como transporte.
- Balanceamento em **modo de espera ativa (standby)**: instância reserva entra online quando o nó principal falha.
- **FGV TCE-SC 2026, q. 98**: a camada de segurança do HTTPS (criptografia e autenticação do site) é o **TLS/SSL** (C).
- Item de 2024 combinou esses protocolos em afirmações curtas de certo/errado: o risco está em **trocar o sujeito** da frase.

## Pegadinhas

- Inverter HTTP/1 e HTTP/2 ("HTTP/2 atende uma por vez" é falso).
- Dizer que WebSocket "usa fluxo de bytes no lugar de mensagens".
- Afirmar que HTTP/2 elimina completamente o head-of-line blocking (só no nível HTTP; TCP ainda sofre).
- Confundir **proxy reverso** com **proxy direto**.
