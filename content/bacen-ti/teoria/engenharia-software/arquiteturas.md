---
status: revisado
fontes:
  - Martin Fowler — Microservices | https://martinfowler.com/articles/microservices.html
  - microservices.io — API Gateway | https://microservices.io/patterns/apigateway.html
  - Martin Fowler — Serverless Architectures | https://martinfowler.com/articles/serverless.html
  - Kubernetes — Pods | https://kubernetes.io/docs/concepts/workloads/pods/
  - Martin Fowler — Circuit Breaker | https://martinfowler.com/bliki/CircuitBreaker.html
  - Martin Fowler — Ubiquitous Language | https://martinfowler.com/bliki/UbiquitousLanguage.html
---
## Resumo

Estilos arquiteturais: camadas, cliente-servidor, baseada em serviços, microsserviços (com orquestração e API gateway), orientada a eventos e *serverless* (FaaS/BaaS) — e como o Kubernetes os hospeda.

## Estilos

- **Em camadas**: apresentação → negócio → dados; cada camada usa a de baixo.
- **Cliente-servidor**: clientes requisitam, servidores respondem.
- **SOA clássica**: serviços orquestrados centralmente, geralmente via **ESB**. **Arquitetura baseada em serviços** (Richards/Ford) é um estilo distinto: serviços de granularidade maior, em geral com banco compartilhado. Fowler trata a SOA como muito próxima dos microsserviços e contrapõe o ESB a *smart endpoints, dumb pipes*.
- **Microsserviços**: serviços pequenos, independentes, implantáveis isoladamente, cada um com seus dados (*database per service*); comunicação via API/mensageria. Exigem observabilidade, automação e lidam com consistência eventual.
  - **API Gateway**: ponto de entrada único — roteamento/proxy, agregação (*fan-out*), tradução de protocolo, segurança/autenticação e a variante **BFF** (*backend for frontend*); *rate limiting* é prática comum, mas não consta na fonte.
  - **Orquestração** (um coordenador central dirige o fluxo) × **coreografia** (serviços reagem a eventos).
- **Orientada a eventos**: produtores publicam eventos; consumidores reagem (Kafka, filas); baixo acoplamento.
  - **Publish/Subscribe**: o produtor publica em um tópico/canal **sem conhecer os consumidores** e sem depender de quantos são; não espera pedido nem confirmação de cada assinante, e não dita como o evento será processado.
- **Circuit Breaker**: envolve chamadas a um serviço remoto; após certo número de falhas o circuito "abre" e as chamadas falham imediatamente (ou usam *fallback*), evitando falha em cascata; depois de um tempo passa a "meio aberto" e testa se o serviço voltou.
- **DDD (Domain-Driven Design, Evans)**: **linguagem ubíqua** = linguagem comum e rigorosa, compartilhada por desenvolvedores e especialistas do domínio e usada em conversas, documentos **e no código**; *bounded context* delimita onde cada modelo/linguagem vale.
- **Serverless**: o provedor gerencia servidores e escala automaticamente; cobrança por uso.
  - **FaaS** (*Function as a Service*): funções acionadas por **eventos**, executadas em contêineres **stateless e efêmeros** gerenciados pelo provedor (AWS Lambda, Azure Functions).
  - **BaaS** (*Backend as a Service*): serviços de terceiros prontos via API — banco de dados (Firebase), autenticação (Auth0, Cognito), armazenamento; para aplicações *rich client*.

## Kubernetes (contexto das questões)

- **Pod**: menor unidade implantável; um ou mais contêineres que compartilham rede e armazenamento. **Sempre roda em um nó** (*node*), que pode ser máquina **física ou virtual** (esta nuance está na página de Nodes). O pod **não migra**: se o nó falha, é recriado em outro.
- **Nó**: roda *kubelet* e o *runtime* de contêineres; o **pod não gerencia kubelets** — é o contrário (o kubelet gerencia os pods do nó).
- *Serverless* sobre Kubernetes (ex.: Knative, OpenFaaS): escala por demanda, inclusive a zero. As plataformas FaaS de código aberto costumam rotear invocações por um *gateway*/Ingress, balancear via *Services* do Kubernetes, escalar com o **HPA** ou com escalonadores próprios (ex.: por requisições simultâneas) e **reaproveitar ferramentas existentes de monitoramento** (ex.: Prometheus), em vez de soluções próprias.
- **Cold start**: latência para iniciar uma nova instância de função (iniciar a função + carregar o ambiente/bibliotecas + inicialização da aplicação). Funções são **stateless** (o estado fica em serviços externos/BaaS).

## O que a banca cobra

- Um cenário (BCB: aplicativo de transações digitais, contêineres em Kubernetes, modo *serverless*) com itens sobre:
  - **Pod sempre executa em um nó**, mesmo físico (certo).
  - No *serverless*, **não há gerência de servidores** pelo cliente; o provedor escala e dimensiona a infraestrutura (certo).
  - **BaaS** dá acesso a serviços de terceiros via API (certo).
  - **FaaS**: execução orientada a eventos em contêineres *stateless* (certo).
  - Item errado: dizer que o cliente deve dimensionar pods e que **"cada pod gerencia os kubelets"** — inversão da hierarquia.
- **FGV SEF-MG 2023** (afirmativa **incorreta**): q. 31 → B (funções de nuvem seriam "stateless **e stateful**" — são stateless); q. 32 → A (funções receberiam CPUs, GPUs e TPUs — o texto-base, aparentemente Schleier-Smith et al., *What serverless computing is and should become*, CACM 2021, aponta justamente a falta de aceleradores; **a confirmar**); q. 33 → E (FaaS de código aberto usariam soluções próprias de métricas — em geral reaproveitam Prometheus etc.).
- **FGV SEF-MG 2023, q. 20**: objetivo da linguagem ubíqua no DDD → **D** (criar uma linguagem compartilhada usada durante o desenvolvimento).
- **FGV STN 2024 (Infra), q. 70**: no Publish/Subscribe o produtor envia eventos **independentemente da quantidade de consumidores** → D.
- **FGV TCE-SC 2026, q. 74**: interromper chamadas a serviço que falha, evitando queda em cascata → **Circuit Breaker** (C).

## Pegadinhas

- Atribuir ao *serverless* a necessidade de dimensionar servidores/pods manualmente.
- Inverter hierarquia: cluster → nós → pods → contêineres.
- Confundir FaaS (funções) com BaaS (serviços prontos).
- Dizer que microsserviços compartilham o mesmo banco de dados "por padrão".
