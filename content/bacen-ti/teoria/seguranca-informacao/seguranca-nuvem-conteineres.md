---
status: rascunho
fontes:
  - AWS – Shared Responsibility Model | https://aws.amazon.com/compliance/shared-responsibility-model/
  - NIST SP 800-190 – Application Container Security Guide | https://csrc.nist.gov/pubs/sp/800/190/final
  - Docker – Docker Engine security | https://docs.docker.com/engine/security/
  - Kubernetes – Cloud Native Security and Kubernetes | https://kubernetes.io/docs/concepts/security/cloud-native-security/
  - Kubernetes – Pod Security Standards | https://kubernetes.io/docs/concepts/security/pod-security-standards/
  - Kubernetes – Secrets | https://kubernetes.io/docs/concepts/configuration/secret/
  - IN GSI/PR nº 1/2020 e normas GSI (portal) | https://www.gov.br/gsi/pt-br/seguranca-da-informacao-e-cibernetica/legislacao
---
## Resumo

Segurança em nuvem parte do **modelo de responsabilidade compartilhada**: o provedor protege a infraestrutura **da** nuvem, e o cliente protege o que coloca **na** nuvem (dados, identidades, configurações). Segurança de contêineres cobre o ciclo inteiro: imagem, registro, orquestrador, contêiner em execução e SO do host. As bases são menor privilégio, isolamento, varredura e assinatura de imagens, gestão de segredos e criptografia.

## Conceitos

- **Responsabilidade compartilhada (AWS)**:
  - *Security **of** the cloud* (provedor): hardware, software, rede e instalações que executam os serviços (regiões, zonas de disponibilidade, locais de borda).
  - *Security **in** the cloud* (cliente): varia com o serviço. Em **IaaS** (EC2), o cliente cuida do **SO convidado** (patches), das aplicações e do firewall (*security group*). Em serviços abstraídos (S3, DynamoDB), cuida de **dados, criptografia e permissões IAM**.
  - Controles **herdados** (físicos/ambientais), **compartilhados** (patching: provedor na infraestrutura, cliente no SO/aplicações) e **específicos do cliente**.
  - Quanto mais gerenciado o serviço (IaaS → PaaS → SaaS), menos responsabilidade do cliente, mas **dados, contas e acessos são sempre do cliente**.
- **Riscos típicos em nuvem**: má configuração (bucket público, porta exposta), credenciais vazadas/chaves em código, IAM excessivo, falta de logs e monitoramento, APIs inseguras, dependência do provedor. Controles: IAM com MFA e menor privilégio, criptografia com gestão de chaves (KMS/HSM), segmentação de rede (VPC, *security groups*), logs centralizados, CSPM (*Cloud Security Posture Management*) e CWPP (*Cloud Workload Protection Platform*).
- **Normas da APF (GSI)**: NC 14/IN01/DSIC/GSIPR **vedava** tratar em nuvem **informação classificada**; IN GSI 5/2021 traz requisitos mínimos de segurança para nuvem na APF. Detalhes e atualizações (IN GSI 8/2025) estão em *politica-normas-gsi*.
- **NIST SP 800-190 (2017)**: guia de segurança de contêineres de aplicação (Souppaya, Morello, Scarfone). Organiza riscos e contramedidas por componente: imagens, registros, orquestradores, contêineres e SO do host e recomenda, entre outras medidas, SO de host específico para contêineres e agrupar contêineres por finalidade e sensibilidade (estrutura e recomendações a confirmar no PDF).
- **Docker (documentação de segurança)**:
  - Isolamento por **namespaces** do kernel (um contêiner não vê nem afeta processos de outro) e limite de recursos por **cgroups** (evita que um contêiner esgote o host, mas não isola dados).
  - O **daemon** normalmente roda como root: quem controla o daemon tem, na prática, **root no host**. Só usuários confiáveis; a API remota exige TLS.
  - **Capabilities**: o Docker remove todas e mantém uma lista permitida; boa prática é remover tudo que não for necessário.
  - **User namespace remap** (root do contêiner mapeado para usuário sem privilégio no host; não vem habilitado por padrão) e **rootless mode** (daemon sem root).
  - Hardening adicional: AppArmor, SELinux, seccomp. **Docker Content Trust**: só executar imagens **assinadas**.
- **Kubernetes**:
  - Fases do ciclo de vida (CNCF): **Develop, Distribute, Deploy, Runtime**. Recomendações: **varrer imagens** por vulnerabilidades, **registro privado**, validar **assinatura/identidade criptográfica** das imagens, isolar por **namespaces** e nós, ResourceQuotas/LimitRanges, autenticação e autorização (**RBAC**), ServiceAccounts para workloads, TLS no tráfego com a API.
  - **Pod Security Standards**: **Privileged** (sem restrições), **Baseline** (impede escaladas de privilégio conhecidas: proíbe `hostNetwork`/`hostPID`/`hostIPC`, contêiner `privileged`, `hostPath` etc.), **Restricted** (hardening forte, estende o Baseline: rodar como não root, sem escalada de privilégio, *drop* de capabilities). Aplicados por namespace pelo **Pod Security Admission** nos modos `enforce` (rejeita), `audit` (registra) e `warn` (avisa).
  - **Secrets**: por padrão ficam **sem criptografia no etcd**; quem tem acesso à API ou ao etcd lê/altera; quem cria Pods num namespace lê os Secrets dele. Mínimo recomendado: **encryption at rest**, **RBAC de menor privilégio**, restringir acesso a contêineres específicos, considerar cofres externos. Base64 é **codificação, não criptografia**.
  - **NetworkPolicy**: controle declarativo do tráfego entre Pods (padrão: tudo liberado até haver política).
- **Boas práticas de imagem**: imagens mínimas/oficiais e com *tag* fixa ou *digest*; não rodar como root; sem segredos na imagem; varredura no pipeline (DevSecOps); sistema de arquivos somente leitura; atualizar e reconstruir em vez de "corrigir" contêiner em execução (imutabilidade).

## O que a banca cobra

- **Não há, na base, questão classificada neste tópico.** O tema está no edital de referência (Segurança da Informação, item 10).
- Relacionada (classificada em *politica-normas-gsi*): **FGV – STN 2024 (Operação de Infraestrutura), q. 20**: pela NC 14/IN01/DSIC/GSIPR, é vedado tratar em nuvem **informação classificada** → **E**.
- Relacionadas (classificadas em *arquiteturas*): **Cebraspe – BCB 2024, item 86**: no FaaS, a lógica roda orientada a eventos em contêineres *stateless* totalmente gerenciados pelo provedor → **Certo**. **Item 84**: no *serverless* o BCB não gerencia servidores → **Certo**.
- Relacionada (classificada em *docker-kubernetes*): **Cebraspe – BCB 2024, item 99**: Kubernetes opera sem Docker, com CRI-O e containerd → **Certo**.
- Espere: divisão de responsabilidades por modelo de serviço; riscos de configuração; segredos no Kubernetes; privilégios do daemon Docker; varredura/assinatura de imagens.

## Pegadinhas

- O provedor **nunca** assume a responsabilidade pelos dados e pelos acessos do cliente, nem em SaaS.
- Em IaaS, patch do **SO convidado** é do cliente; do hipervisor e do hardware, do provedor.
- Secret do Kubernetes não é cifrado por padrão; base64 não protege.
- Contêiner **não** é fronteira de segurança tão forte quanto VM: compartilha o kernel do host.
- Acesso ao socket/daemon do Docker equivale a root no host. Contêiner `--privileged` anula boa parte do isolamento.
- cgroups limitam **recursos**; namespaces **isolam** visão de processos/rede/sistema de arquivos.
