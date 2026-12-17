---
status: rascunho
fontes:
  - Roteiro de Métricas de Software do SISP, versão 3.0 (SGD/MGI, 2026) | https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/roteiro-de-metricas-3-0.pdf
  - IFPUG – Function Point Analysis | https://ifpug.org/ifpug-standards/fpa
---
## Resumo

A **Análise de Pontos de Função (APF)** mede o **tamanho funcional** do software do ponto de vista do **usuário**, de forma independente de tecnologia e linguagem. É padronizada pelo IFPUG (*Counting Practices Manual*, CPM 4.3.1; norma ISO/IEC 20926:2009) e é a métrica de referência nas contratações de software da APF (Roteiro de Métricas do SISP, hoje na **versão 3.0**). Conta **funções de dados** (ALI, AIE) e **funções transacionais** (EE, SE, CE), cada uma pesada pela complexidade.

## Conceitos

- **Processo de contagem (CPM 4.3.1)**: reunir documentação → determinar **propósito, escopo, tipo de contagem e fronteira** → contar funções de dados → contar funções transacionais → calcular o tamanho → documentar e reportar.
- **Tipos de contagem**: projeto de **desenvolvimento** (funcionalidades da primeira versão + conversão de dados); projeto de **melhoria** (incluídas, alteradas, excluídas + conversão); **aplicação** (*baseline*: aplicação já instalada).
- **Fronteira da aplicação**: limite lógico entre a aplicação medida, os usuários e outras aplicações, definido pela **visão do usuário**, não por tecnologia ou plataforma.
- **Funções de dados**:
  - **ALI (Arquivo Lógico Interno)**: grupo de dados logicamente relacionados, reconhecido pelo usuário, **mantido** por processo elementar **da própria aplicação** contada.
  - **AIE (Arquivo de Interface Externa)**: grupo de dados reconhecido pelo usuário, **mantido por outra aplicação** e apenas **referenciado** pela aplicação contada. Todo AIE é obrigatoriamente **ALI de outra aplicação**.
  - Complexidade por **DER** (dados elementares referenciados: campos únicos reconhecidos pelo usuário) e **RLR** (registros lógicos referenciados: subgrupos).
- **Funções transacionais** (cada uma é um **processo elementar**):
  - **EE (Entrada Externa)**: processa dados ou informação de controle que **entram** pela fronteira; intenção primária: **manter ALI** ou **alterar o comportamento** do sistema.
  - **CE (Consulta Externa)**: envia dados para fora apenas por **recuperação**; **sem cálculo, sem dado derivado, sem manter ALI, sem alterar comportamento**; referencia no mínimo 1 arquivo.
  - **SE (Saída Externa)**: envia dados para fora com **processamento adicional**: **cálculo**, **dados derivados**, manutenção de ALI ou alteração de comportamento.
  - Complexidade por **DER** e **ALR** (arquivos lógicos referenciados: ALI/AIE lidos ou mantidos).
- **Contribuição (PF) por complexidade baixa / média / alta**:
  - ALI: **7 / 10 / 15**; AIE: **5 / 7 / 10**.
  - EE: **3 / 4 / 6**; CE: **3 / 4 / 6**; SE: **4 / 5 / 7**.
  - Faixas para dados: DER 1–19 / 20–50 / >50 × RLR 1 / 2–5 / >5. Para EE: DER 1–4 / 5–15 / >15 × ALR 0–1 / 2 / >2. Para SE/CE: DER 1–5 / 6–19 / >19 × ALR 0–1 / 2–3 / >3.
- **SFP (Simple Function Point, IFPUG SPM 2.1)**: não distingue EE/CE/SE nem ALI/AIE e dispensa contar DER/ALR/RLR. **Arquivo Lógico (AL) = 7,0 SFP**; **Processo Elementar (PE) = 4,6 SFP**. O Roteiro SISP 3.0 aceita APF e SFP.
- **Roteiro SISP 3.0 – projeto de melhoria**: `PF_MELHORIA = PF_INCLUÍDO + (FI × PF_ALTERADO) + (0,50 × PF_EXCLUÍDO) + PF_CONVERSÃO`. Fator de impacto **FI = 63%** quando a funcionalidade foi desenvolvida/mantida pela própria contratada e **84%** quando não foi. Desenvolvimento: `PF_DESENVOLVIMENTO = PF_INCLUÍDO + PF_CONVERSÃO`. O roteiro também traz Story Points Padronizados (SPP) e Horas de Serviço Técnico (HST).
- **Fator de ajuste (VAF, 14 características gerais do sistema)**: tornou-se opcional no IFPUG (fora do padrão ISO/IEC 20926) e o Roteiro SISP 3.0 não o aplica no cálculo: o tamanho é a soma das contribuições da tabela acima (detalhes a confirmar no CPM).
- **Outras métricas**: NESMA (contagem indicativa/estimada), COSMIC (ISO 19761), linhas de código (dependem de linguagem), pontos de caso de uso, *story points* (relativos à equipe, não padronizados).

## O que a banca cobra

- **FGV – TCE-SC 2026 (Auditor TI), q. 75**: auditoria encontrou ALI contado para tabelas **apenas referenciadas para consulta e mantidas por outro sistema** → devem ser classificadas como **AIE** (**B**). Contá-las como ALI infla o tamanho (7/10/15 em vez de 5/7/10 PF).
- Espere: classificar funções (ALI × AIE; EE × SE × CE), pesos, tipos de contagem, fronteira, uso de PF em contratos (pagamento por resultado, Roteiro SISP).

## Pegadinhas

- O que define ALI × AIE é **quem mantém** os dados, não onde estão fisicamente.
- Consulta com **cálculo** ou **dado derivado** (total, média) é **SE**, não CE.
- Relatório gerado não é automaticamente SE: sem cálculo/derivação, é CE.
- PF mede **tamanho funcional**, não esforço, custo ou qualidade (esses vêm da produtividade aplicada ao tamanho).
- APF é independente de tecnologia: trocar a linguagem não altera a contagem.
- Exclusão em projeto de melhoria entra com **50%** no Roteiro SISP; alteração entra com o **FI**.
