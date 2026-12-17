---
status: revisado
fontes:
  - NIST SP 800-145 - The NIST Definition of Cloud Computing | https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf
  - AWS Well-Architected Framework | https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
---
## Resumo

Pela definição do **NIST (SP 800-145)**, computação em nuvem tem **5 características essenciais**, **3 modelos de serviço** (IaaS, PaaS, SaaS) e **4 modelos de implantação** (privada, comunitária, pública, híbrida). Bancas cobram classificação de cenários em IaaS/PaaS/SaaS, elasticidade × escalabilidade, multicloud × híbrida e pilares *Well-Architected*.

## Conceitos

- **Características essenciais (NIST)**: autosserviço sob demanda; amplo acesso à rede; *pooling* de recursos (multi-inquilino, independência de localização); **elasticidade rápida** (provisionar e liberar, às vezes automaticamente, conforme a demanda); serviço medido (pagamento por uso).
- **Modelos de serviço**:
  - **IaaS**: consumidor provisiona processamento, armazenamento e rede; gerencia SO e aplicações (ex.: VMs EC2, Compute Engine).
  - **PaaS**: consumidor implanta aplicações próprias usando linguagens, bibliotecas e ferramentas do provedor; não gerencia SO/infraestrutura (ex.: App Engine, Azure App Service, Elastic Beanstalk). É o modelo de **middleware**, plataforma de desenvolvimento, banco de dados gerenciado.
  - **SaaS**: consumidor usa aplicações do provedor via navegador ou API (ex.: webmail, Microsoft 365, Google Workspace).
  - Variações de mercado: FaaS/*serverless*, CaaS, BaaS, DBaaS.
- **Modelos de implantação (NIST)**: **privada** (uso exclusivo de uma organização, on ou off premises); **comunitária** (organizações com interesses comuns); **pública** (uso aberto, nas instalações do provedor); **híbrida** (composição de duas ou mais infraestruturas distintas ligadas por tecnologia que permite portabilidade, ex.: *cloud bursting*).
- **Multicloud** (não é modelo NIST): uso combinado de **várias nuvens públicas** (AWS, Azure, GCP) para aproveitar o melhor de cada uma e evitar *lock-in*. Híbrida = privada/on-premises + pública.
- **Escalabilidade × elasticidade**: escalabilidade é a capacidade de crescer (vertical = *scale up*, maior máquina; horizontal = *scale out*, mais máquinas); elasticidade é ajustar recursos **automaticamente** para cima e para baixo conforme a demanda (picos sazonais, custo otimizado).
- **Responsabilidade compartilhada**: quanto mais alto o modelo (IaaS → SaaS), mais responsabilidades ficam com o provedor.
- **Well-Architected (AWS)**: 6 pilares — Excelência Operacional, Segurança, Confiabilidade, Eficiência de Performance, Otimização de Custos e Sustentabilidade (Azure e Google têm frameworks análogos; a questão FGV fala em "5 pilares comuns"). **Excelência operacional** = suportar desenvolvimento e executar cargas de trabalho com eficácia, obter *insights* das operações e melhorar continuamente processos e procedimentos.
- **Site estático**: armazenamento de objetos (ex.: S3) + **CDN** é mais barato e escalável que VM grande.
- **Outros termos**: *edge computing* (processar perto da fonte), HCI (infraestrutura hiperconvergente: computação+armazenamento+rede integrados por software), *lift-and-shift*, regiões e zonas de disponibilidade.

## O que a banca cobra

- **FGV – STN 2024 (Auditor TI, Transformação Digital), Q13**: pilar que inclui suportar desenvolvimento, executar cargas, obter insights e melhorar continuamente → **Excelência Operacional** (A).
- **FGV – STN 2024, Q14**: site estático em VM super dimensionada → **armazenamento de objetos (S3) + CDN** (D).
- **FGV – STN 2024, Q15**: uso combinado de várias nuvens públicas → **Multi Cloud** (B) (não "Híbrida").
- **FGV – SEF-MG 2023 (Auditor TI), Q23**: picos sazonais, otimizar custos e manter recursos automaticamente → conceitos **escalabilidade e elasticidade** → **II e III, apenas** (B).
- **FGV – TCE-SC 2026 (Auditor TI), Q86**: migração do e-mail para Office 365, consumindo a aplicação final via web → **SaaS** (C).
- **Cebraspe – BCB 2024, item 106**: plataforma para middleware, BPM e banco de dados descrita como IaaS → **Errado** (é PaaS).

## Pegadinhas

- **Híbrida ≠ multicloud**: híbrida combina tipos (privada + pública); multicloud combina provedores públicos.
- Middleware/plataforma de desenvolvimento = **PaaS**, não IaaS.
- Elasticidade implica **reduzir** também, não só crescer.
- Aumentar a VM é escala **vertical**; adicionar instâncias é **horizontal**.
- O NIST lista **5** características, **3** modelos de serviço e **4** de implantação; multicloud, edge e serverless não fazem parte da definição.
