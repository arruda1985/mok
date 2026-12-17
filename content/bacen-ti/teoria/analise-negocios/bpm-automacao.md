---
status: revisado
fontes:
  - OMG - Business Process Model and Notation (BPMN) 2.0.2 | https://www.omg.org/spec/BPMN/2.0.2/
  - Red Hat - BPMN2 gateways | https://docs.redhat.com/en/documentation/red_hat_process_automation_manager/7.6/html/designing_business_processes_in_business_central/bpmn-gateways_business-processes
  - ENAP - Módulo 4: ferramentas para gestão de processos | https://repositorio.enap.gov.br/handle/1/2900
---
## Resumo

**BPM (Business Process Management)** é a disciplina de gestão que identifica, modela, analisa, redesenha, implementa, monitora e melhora continuamente processos ponta a ponta. A notação padrão é o **BPMN 2.0** (OMG; também ISO/IEC 19510). Automação vai de BPMS/workflow a **RPA** e plataformas **low-code/no-code**.

## Conceitos

- **Classificação de processos** (BPM CBOK/ABPMP — a confirmar redação): **primários** (finalísticos/operacionais/de negócio: entregam valor diretamente ao cliente externo, ligados à missão), **de suporte** (apoiam os primários: RH, TI, compras) e **de gestão/gerenciamento** (medem, monitoram, controlam).
- **Ciclo BPM**: planejamento → modelagem/análise (**AS-IS**, estado atual, diagnóstico de gargalos) → desenho (**TO-BE**, estado futuro proposto, com participação dos stakeholders) → implementação → monitoramento → refinamento.
- **BPMN 2.0 – elementos**:
  - **Eventos** (círculos): início (borda fina), intermediário (borda dupla), fim (borda grossa); tipos: mensagem, timer, erro, sinal etc.
  - **Atividades** (retângulos arredondados): tarefa, subprocesso.
  - **Gateways** (losangos): **exclusivo (X)** – um único caminho conforme condição; **paralelo (+)** – divide em **todos** os caminhos simultaneamente, sem condição (e sincroniza na junção); **inclusivo (O)** – um ou mais caminhos cujas condições sejam verdadeiras; **baseado em eventos** – o caminho depende do evento que ocorrer primeiro.
  - **Fluxos**: de sequência (dentro do pool), de **mensagem** (entre pools), associação. **Pools** (participantes) e **lanes** (papéis/áreas).
- **Abordagens de mudança**: melhoria contínua (incremental, PDCA, Lean, Six Sigma) × **BPR** (reengenharia: redesenho radical).
- **Sistemas corporativos**: **ERP** (integra áreas internas da empresa em base única), **CRM** (relacionamento com clientes), **SCM** (cadeia de suprimentos ponta a ponta: fornecedores → produção → distribuição → consumidor), **EAI** (integração de aplicações via middleware).
- **RPA**: "robôs" de software que imitam ações humanas na interface para automatizar **tarefas** repetitivas, baseadas em regras, sem julgamento. **Complementa** o BPM (pode ser componente de uma estratégia BPM); BPM trata o processo ponta a ponta.
- **Low-code/no-code**: desenvolvimento visual (arrastar e soltar). No-code: usuários de negócio sem programar; low-code: reduz código, mas exige conhecimento técnico para customizações e integrações. Ambos exigem entendimento do processo; riscos: *shadow IT*, *lock-in*, governança.

## O que a banca cobra

- **FGV – STN 2024 (Auditor TI, Transformação Digital)**:
  - Q42: processo que entrega valor diretamente ao cliente, ligado à missão → **Operacional** (A) (= primário/finalístico).
  - Q44 (AS-IS/TO-BE): V – F – V – F (B). TO-BE não ignora o estado atual; stakeholders não são opcionais.
  - Q45: integrar fornecedores, produção e distribuição, visão completa da cadeia → **SCM** (E).
  - Q54 (BPM × RPA): II e III corretas (D); não são mutuamente exclusivas.
  - Q55 (no-code/low-code): I, II e IV (C); III é falsa ("dependem unicamente" da nuvem do fornecedor).
- **FGV – TCE-SC 2026 (Auditor TI), Q88**: dividir o fluxo em dois caminhos simultâneos sem condição → **Parallel Gateway (+)** (B).

## Pegadinhas

- Paralelo (+) não avalia condição; inclusivo (O) avalia e pode ativar vários; exclusivo (X) ativa só um.
- Fluxo de mensagem só **entre** pools; fluxo de sequência não cruza pools.
- RPA automatiza tarefas na camada de interface; não redesenha processos.
- ERP integra a empresa internamente; SCM foca a cadeia de suprimentos com parceiros externos.
- BPR = mudança radical; melhoria contínua = incremental.
