---
status: revisado
fontes:
  - Atlan – DAMA DMBOK Framework | https://atlan.com/dama-dmbok-framework/
  - Dataversity – What is the DMBOK | https://www.dataversity.net/articles/what-is-the-data-management-body-of-knowledge-dmbok/
  - 5-Star Open Data (Tim Berners-Lee) | https://5stardata.info/pt-BR/
  - Decreto 8.777/2016 – Política de Dados Abertos | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/decreto/d8777.htm
  - Decreto 10.046/2019 (revogado em 2026) | https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/decreto/d10046.htm
  - Decreto 13.201/2026 – Política de Governança de Dados (resumo Lex) | https://www.lex.com.br/decreto-no-13-201-de-9-de-dezembro-de-2026/
  - Convergência Digital – decreto e nuvem | https://convergenciadigital.com.br/governo/decreto-muda-servico-de-nuvem-no-governo-e-impede-dados-armazenados-fora-do-brasil/
---
## Resumo

Governança de dados é o exercício de autoridade, controle e tomada de decisão compartilhada (planejamento, monitoramento e imposição) sobre a gestão dos ativos de dados. No **DAMA-DMBOK2** ela fica no **centro da "roda"** de áreas de conhecimento. No governo federal, o tema é regido pelo **Decreto 13.201/2026**, que revogou o Decreto 10.046/2019, e pela política de **dados abertos** (Decreto 8.777/2016).

## Conceitos

- **DAMA-DMBOK2**: a roda tem governança de dados ao centro e as demais áreas em volta.
  - Áreas: arquitetura; modelagem e design; armazenamento e operações; segurança; integração e interoperabilidade; documentos e conteúdo; dados mestres e de referência; data warehousing e BI; metadados; qualidade de dados.
  - São **11 áreas de conhecimento** no total: governança (centro) + as 10 acima.
- **Governança ≠ gestão de dados**:
  - governança define políticas, papéis e direitos decisórios e supervisiona;
  - gestão (ex.: operações, ciclo de vida até arquivamento ou descarte) executa.
- **Papéis típicos**: patrocinador/conselho de governança de dados, *data owner*, *data steward* (curador), custodiante (TI).
- **MDM**: dados mestres e de referência produzem o *golden record*, que é área própria do DMBOK, não "governança".
- **5 estrelas dos dados abertos** (Berners-Lee):
  1. ★ qualquer formato na web, com licença aberta;
  2. ★★ estruturado (ex.: planilha em vez de imagem escaneada);
  3. ★★★ **formato não proprietário** (ex.: CSV em vez de Excel);
  4. ★★★★ URIs para identificar itens (RDF/SPARQL);
  5. ★★★★★ dados ligados a outros dados (*linked data*).
- **Decreto 8.777/2016**:
  - dados abertos: acessíveis ao público, legíveis por máquina, com licença aberta;
  - formato aberto: não proprietário, com especificação pública;
  - Plano de Dados Abertos em cada órgão;
  - gestão da política coordenada pela CGU (redação dada pelo Decreto 9.903/2019; o Decreto 13.201/2026, art. 54, I, revogou parte dessa alteração — situação atual a confirmar).
- **Decreto 13.201, de 9/12/2026** (DOU de 10/12/2026), Política de Governança de Dados do Executivo federal:
  - estrutura: SGD, Comitê Central de Governança de Dados e órgãos;
  - em cada órgão: instância estratégica, executivo de dados, curadores;
  - instrumentos: Política Interna de Governança de Dados, Estratégia de Dados e Plano de Implementação;
  - preferência pela interoperabilidade;
  - registros de referência;
  - dados em "ambiente externo" (nuvem privada ou exterior): regra é **não hospedar**, com exceção cumulativa para dado sem restrição de acesso, decisão do Comitê de Governança Digital com análise de risco e backup no Brasil (art. 44, parágrafo único; pelo art. 47, vale para contratos firmados após 180 dias da publicação, prazo prorrogável pela SGD);
  - revoga os Decretos 10.046/2019, 10.403/2020, 11.266/2022 e 11.574/2023, entre outros dispositivos (art. 54).
  - Detalhes conferidos apenas em fonte secundária: confirmar no Planalto.
- **Decreto 10.046/2019 (histórico, revogado)**: níveis de compartilhamento **amplo, restrito e específico**; Cadastro Base do Cidadão.

## O que a banca cobra

- **TCE-GO 2024 q.91**: 3 estrelas = disponível na internet "**de maneira estruturada e formato não proprietário**" → **C**.
  - RDF/SPARQL correspondem a 4 estrelas; dados conectados, a 5.
- **SEFMG 2023 q.27** (conceito DAMA de governança de dados): gabarito **A** ("função central da gestão, exercício da autoridade e do controle").
  - As outras descrevem arquitetura (B), segurança (C), operações/ciclo de vida (D) e MDM/golden record (E).
- **BCB 2024 (Cebraspe) q.119**: "entender as necessidades estratégicas de dados e desenvolver/manter uma estratégia de dados" são objetivos do planejamento da gestão de dados → **Certo**.

## Pegadinhas

- Formato aberto ≠ licença aberta. Excel (xls) é estruturado, mas proprietário: vale 2 estrelas, não 3.
- Governança de dados não "mantém os dados até a eliminação" (isso é gestão/operações) e não é "arquitetura" nem "segurança".
- Questões antigas citam o Decreto 10.046/2019 (níveis amplo, restrito e específico), **revogado pelo Decreto 13.201/2026**.
