---
status: revisado
fontes:
  - Fielding — Estilo arquitetural REST (tese, cap. 5) | https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm
  - GraphQL — Aprenda | https://graphql.org/learn/
  - GraphQL sobre HTTP | https://graphql.org/learn/serving-over-http/
  - RFC 5789 — PATCH | https://www.rfc-editor.org/rfc/rfc5789
  - RFC 6585 — HTTP 429 | https://www.rfc-editor.org/rfc/rfc6585
  - RFC 9110 — Semântica HTTP | https://www.rfc-editor.org/rfc/rfc9110
---
## Resumo

**REST** é um estilo arquitetural para sistemas hipermídia distribuídos (Fielding), normalmente implementado sobre HTTP (recursos, verbos, *stateless*). **GraphQL** é uma linguagem de consulta para APIs em que o cliente pede exatamente os campos que quer, em um único *endpoint*.

## REST

- **Restrições**: cliente-servidor; **sem estado (*stateless*)** — cada requisição carrega toda a informação necessária e o servidor não guarda contexto de sessão entre requisições; **cache**; interface uniforme (recursos identificados por URI, representações, mensagens autodescritivas, HATEOAS); sistema em camadas; código sob demanda (opcional).
- **Verbos** (RFC 9110): **seguros**: GET, HEAD, OPTIONS, TRACE; **idempotentes**: PUT, DELETE e todos os seguros; POST processa a representação conforme a semântica do recurso (criar é o uso típico) e **não é idempotente**. **PATCH** (alteração parcial) não está na RFC 9110, e sim na **RFC 5789**, e **não é idempotente** por definição.
- **Status**: 2xx sucesso (200, 201, 204), 3xx redirecionamento, 4xx erro do cliente (400, 401, 403, 404; **429** vem da RFC 6585, não da 9110), 5xx erro do servidor.
- **Richardson Maturity Model** (conceito de mercado, divulgado por Fowler — não vem de Fielding): níveis 0–3 (recursos → verbos → HATEOAS).
- Problemas: *over-fetching* / *under-fetching*, múltiplas idas ao servidor.

## GraphQL

- Normalmente **um endpoint** (convenção do GraphQL sobre HTTP, não obrigação da linguagem); o cliente envia uma *query* descrevendo os campos e recebe o que pediu. **Reduz** *over/under-fetching*.
- Tipos: **Query** (leitura), **Mutation** (escrita), **Subscription** (tempo real). Esquema fortemente tipado.
- **Resolvers** buscam os dados — em qualquer fonte (SQL, NoSQL, REST, outros serviços).
- **GraphQL não é SQL** e **não executa SQL diretamente** nos SGBDs: é uma camada de API; o acesso ao banco é feito pelos resolvers/ORM.
- Cuidados: problema N+1 (mitigado com *batching*, p.ex. *DataLoader*), complexidade de consulta e cache: *mutations* exigem POST; GET é opcional e só para *queries* (cache HTTP/CDN é possível com GET ou *persisted queries*).

## O que a banca cobra

- Cenário de uma API com requisitos: solicitações gerenciadas por HTTP, recursos em qualquer ordem, isolamento entre solicitações → arquitetura **RESTful** e **stateless** (item certo: o servidor completa cada solicitação independentemente das anteriores).
- Item errado: GraphQL "executa comandos SQL em arquiteturas RESTful diretamente no SGBD" — falso; GraphQL **não é** uma linguagem de banco nem executa SQL por si.

## Pegadinhas

- Confundir *stateless* com "sem banco de dados" ou "sem autenticação".
- Dizer que GraphQL substitui o SGBD ou roda SQL nativamente.
- Esquecer que GET e PUT são idempotentes, POST não.
