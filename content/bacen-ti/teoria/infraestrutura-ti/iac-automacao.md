---
status: revisado
fontes:
  - Ansible - Basic concepts | https://docs.ansible.com/ansible/latest/getting_started/basic_concepts.html
  - Ansible - Developing modules | https://docs.ansible.com/projects/ansible/latest/dev_guide/developing_modules_general.html
  - What is Terraform? | https://developer.hashicorp.com/terraform/intro
---
## Resumo

**Infraestrutura como Código (IaC)** é gerenciar e provisionar infraestrutura (redes, sub-redes, balanceadores, VMs, contêineres) por meio de arquivos de definição versionados, em vez de configuração manual. Traz repetibilidade, versionamento, revisão de código, automação em pipelines CI/CD e redução de *drift* de configuração.

## Conceitos

- **Declarativo × imperativo**: declarativo descreve o **estado final** desejado e a ferramenta calcula os passos (Terraform, manifestos Kubernetes, CloudFormation); imperativo descreve a **sequência de comandos** (scripts shell).
- **Provisionamento × gerência de configuração**: provisionar cria recursos (Terraform, CloudFormation, ARM/Bicep); gerenciar configuração instala e configura software nos servidores (Ansible, Puppet, Chef, SaltStack).
- **Idempotência**: aplicar o mesmo código várias vezes gera o mesmo resultado, sem efeitos colaterais.
- **Infraestrutura imutável**: em vez de alterar servidores em produção, substitui-se por novos construídos a partir da definição.
- **Terraform** (HashiCorp): configuração declarativa (HCL); fluxo **write → plan → apply** (`terraform init`, `plan`, `apply`, `destroy`); **state** = registro da infraestrutura real, usado para calcular mudanças; **providers** integram qualquer plataforma com API.
- **Ansible** (Red Hat, código aberto):
  - **Agentless**: normalmente não é instalado nos nós gerenciados; usa SSH (ou WinRM) a partir do **control node**.
  - **Inventory**: lista de nós gerenciados (hosts e grupos).
  - **Playbook**: arquivo **YAML** que contém uma ou mais **plays**.
  - **Play**: mapeia hosts a uma **lista ordenada** de tasks.
  - **Task**: definição de uma ação aplicada ao host; chama um **module**.
  - **Module**: código copiado e executado no nó; pode ser escrito em **qualquer linguagem que retorne JSON** (oficiais: Python ou PowerShell).
  - **Handlers**: tasks executadas só quando notificadas por mudança. **Roles** e **Collections**: reuso/distribuição de conteúdo.
- **Outros**: Puppet/Chef (modelo com agente, em geral), Packer (imagens), GitOps (Git como fonte da verdade, ex.: Argo CD).

## O que a banca cobra

- **FGV – STN 2024 (Auditor TI, Operação de Infraestrutura), Q60** (Ansible): correta = **C** — módulos podem ser escritos em qualquer linguagem que retorne JSON (Ruby, Python, bash). Erradas: task não é arquivo com plays (isso é playbook); tasks numa play rodam **em ordem**; inventory é lista de hosts, não coleção de módulos; Ansible **não** exige agentes.
- **Cebraspe – BCB 2024 (Analista TI), item 97**: IaC permite implantar sub-redes, balanceadores e VMs via código sem configuração manual → **Certo**.

## Pegadinhas

- Playbook contém plays; play contém tasks; task chama module. Inverter a hierarquia é erro clássico.
- Ansible é *agentless* (SSH); Puppet/Chef tradicionalmente usam agente.
- Terraform é declarativo e mantém **state**; Ansible é "declarativo por módulos", mas executa tasks em ordem (procedural na sequência).
- Idempotência é característica desejada, não garantida por qualquer script.
