---
status: revisado
fontes:
  - DORA — métricas e capacidades | https://dora.dev/
  - OWASP DevSecOps Guideline | https://owasp.org/www-project-devsecops-guideline/
  - Martin Fowler — Continuous Integration | https://martinfowler.com/articles/continuousIntegration.html
  - Atlassian — CALMS framework | https://www.atlassian.com/devops/frameworks/calms-framework
---
## Resumo

DevOps integra desenvolvimento e operações para entregar software com frequência e confiabilidade; DevSecOps embute segurança em todo o ciclo ("shift left"). CI/CD automatiza build, teste e entrega.

## Conceitos

- **DevOps**: cultura + práticas + automação. Modelo **CALMS**: *Culture*, *Automation*, *Lean*, *Measurement*, *Sharing* — evolução do **CAMS** (John Willis e Damon Edwards, 2010), com o *Lean* acrescentado por Jez Humble (autoria exata é disputada entre as fontes).
- **Integração contínua (CI)**: integrar o código na linha principal **pelo menos uma vez ao dia** (idealmente várias); cada integração dispara build e testes automáticos.
- **Entrega contínua (Continuous Delivery)**: todo commit que passa na pipeline **pode** ir para produção; o deploy final é uma **decisão de negócio** (aprovação manual). A entrega contínua é pré-requisito da implantação contínua.
- **Implantação contínua (Continuous Deployment)**: vai para produção **automaticamente**, sem aprovação humana.
- **Pipeline típica**: commit → build → testes unitários → análise estática → testes de integração → empacotamento → deploy em homologação → testes → produção.
- **Estratégias de deploy**: *blue/green*, *canary*, *rolling*, *feature flags*.
- **Métricas DORA** (5 atualmente): vazão — *change lead time*, frequência de deploy, tempo de recuperação de deploy com falha; instabilidade — taxa de falha de mudanças e *deployment rework rate* (adicionada em 2024). As "quatro chaves" clássicas incluíam o *time to restore service*.

## DevSecOps

- **Shift left**: segurança desde o início, não só no fim.
- Ferramentas na pipeline: **SAST** (análise estática do código), **IAST** (análise interativa, com instrumentação durante a execução), **DAST** (teste dinâmico da aplicação em execução — baseado, por exemplo, nas recomendações do **OWASP**), **SCA** (dependências vulneráveis), varredura de imagens de contêiner, detecção de *secrets*, **IaC scanning**.
- **SBOM** (lista de componentes) e assinatura de artefatos para cadeia de suprimentos.

## O que a banca cobra

- **DAST apoiado no OWASP** como parte dos testes no DevSecOps (item certo).
- Princípios do DevOps: integração, entrega e implantação contínuas **com segurança em todo o ciclo de vida** (item 77, gabarito **errado**; a banca não publicou justificativa — a leitura mais provável, **a confirmar**, é que "com segurança em todo o ciclo de vida" descreve o DevSecOps, e não os princípios básicos do DevOps).
- **FGV TCE-GO 2024, q. 72** (gabarito C — só a III): CI **não** é integrar "apenas ao final de cada sprint" (I falsa); *Continuous Delivery* não é parte da filosofia "Mobile First" nem dispensa aprovação para chegar ao usuário — isso seria *deployment* (II falsa); DevSecOps integra segurança desde o início sem comprometer a velocidade (III certa).
- Diferença entre **entrega** e **implantação** contínua; papel de cada tipo de teste na pipeline.

## Pegadinhas

- Trocar *Continuous Delivery* por *Continuous Deployment*.
- Confundir SAST (código parado) com DAST (aplicação rodando).
- Achar que DevOps é só "ferramentas de CI/CD" — é cultura e práticas.
