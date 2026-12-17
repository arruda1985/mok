---
status: revisado
fontes:
  - Bitcoin: A Peer-to-Peer Electronic Cash System (Nakamoto) | https://bitcoin.org/bitcoin.pdf
  - Distributed ledger | https://en.wikipedia.org/wiki/Distributed_ledger
  - Relatório do piloto Drex, fase 1 (BCB) | https://www.bcb.gov.br/content/estabilidadefinanceira/real_digital_docs/piloto/Relatorio_Drex_piloto_fase_1.pdf
  - NIST — Blockchain Technology Overview (NISTIR 8202) | https://nvlpubs.nist.gov/nistpubs/ir/2018/NIST.IR.8202.pdf
---
## Resumo

**DLT (Distributed Ledger Technology)** é um livro-razão replicado e sincronizado entre vários nós, sem autoridade central única, com consenso para validar registros. **Blockchain** é um tipo de DLT.

## Conceitos

- **Blockchain**: dados em **blocos** encadeados por *hash* criptográfico (cada bloco referencia o hash do anterior) → registros **resistentes a adulteração e com adulteração evidente** (*tamper resistant / tamper evident*). O NIST ressalta que uma blockchain **não é absolutamente imutável** (ex.: blocos recentes, *forks*) — pegadinha clássica.
- **Nós** mantêm cópias do livro-razão; **consenso** valida novos blocos: *Proof of Work*, *Proof of Stake*; em redes permissionadas também *Round Robin*, *Proof of Authority/Identity* e variações de **PBFT** (tolerância a falhas bizantinas). *Raft* tolera só falhas por queda (*crash*), não bizantinas. *Soft fork* × *hard fork*: mudança de regras compatível × incompatível com os nós antigos.
- **Criptografia usada**: **funções de hash** (integridade, encadeamento) e **assinatura digital** com par de chaves assimétricas (autoria/autorização de transações). **Chaves assimétricas são um componente, não a definição de DLT.**
- **Tipos**: pública/sem permissão (Bitcoin, Ethereum), **privada/com permissão** (Hyperledger Fabric, Corda). Nem toda DLT é blockchain (ex.: DAG).
- **Contratos inteligentes** (*smart contracts*): código executado na rede.
- **Aplicações**: moedas digitais, registros, **CBDC** (moeda digital de banco central), tokenização e liquidação de ativos.
- **Drex (Brasil)**: nasceu como piloto de DLT **permissionada** (plataforma Hyperledger Besu; fases 1 e 2, 2023–2025). Segundo reportagens de ago/2025, o BC reformulou o projeto: a primeira entrega (prevista para 2026) seria **sem blockchain**, focada em reconciliação de gravames, com DLT adiada. Reportagens posteriores dizem ainda que a plataforma de testes em blockchain foi desligada em nov/2025. **[a confirmar no site do BCB — só há fontes de imprensa; não encontrei confirmação oficial nem notícia do lançamento efetivo em 2026.]**

## O que a banca cobra

- **Item 93 (2024)** afirmou que DLT é "uma tecnologia de criptografia de chave assimétrica" com chaves separadas para proteger livros-razão → **errado**: DLT é uma tecnologia de **registro distribuído**; a criptografia assimétrica é só uma das peças.
- **FGV STN 2024 (Transformação Digital)**: q. 16 — o *halving* (a cada 210.000 blocos) reduz pela metade a recompensa, **diminuindo a taxa de emissão** de novos bitcoins e aumentando a escassez (C); q. 17 — dificuldade de trazer dados externos confiáveis para contratos inteligentes = **problema do oráculo** (C); q. 18 — carteira de *hardware* é **cold wallet**, não *hot* (F); *paper wallet* existe (V); DeFi dispensa intermediários (V); em *exchange* centralizada a **custódia das chaves é da exchange**, não do usuário (F) → F-V-V-F (D).
- Foco provável para o BACEN: consenso, **imutabilidade (não absoluta)**, redes permissionadas e a trajetória do **Drex** (o fato recente de 2025 é candidato a ser cobrado).

## Pegadinhas

- Definir DLT por uma técnica criptográfica em vez de pelo registro replicado e consensual.
- Achar que toda DLT é pública ou que blockchain = Bitcoin.
