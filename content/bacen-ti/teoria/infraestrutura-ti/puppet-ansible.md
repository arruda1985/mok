---
status: rascunho
fontes:
  - Ansible – Basic concepts | https://docs.ansible.com/ansible/latest/getting_started/basic_concepts.html
  - Ansible – Developing modules | https://docs.ansible.com/projects/ansible/latest/dev_guide/developing_modules_general.html
  - Puppet – Architecture | https://help.puppet.com/core/current/Content/PuppetCore/architecture.htm
  - Puppet – Language overview | https://help.puppet.com/core/current/Content/PuppetCore/intro_puppet_language_and_code.htm
  - Puppet – Platform overview | https://help.puppet.com/core/8/Content/PuppetCore/puppet_overview.htm
---
## Resumo

**Puppet** e **Ansible** são ferramentas de **gerência de configuração e automação** que descrevem o **estado desejado** da infraestrutura como código. O **Puppet** usa arquitetura **cliente-servidor com agente**: o agente envia *facts*, recebe um **catálogo** compilado pelo **primary server** e o aplica. O **Ansible** é **sem agente** (*agentless*): um **control node** executa *playbooks* YAML e envia **módulos** aos nós via SSH/WinRM. Conceitos gerais de IaC (declarativo × imperativo, idempotência, Terraform) estão em *iac-automacao*.

## Conceitos

- **Puppet**:
  - Pacotes da plataforma: `puppetserver`, `puppet-agent` (inclui **Facter** e **Hiera**) e `puppetdb` (opcional).
  - **Arquitetura agente/servidor**: o **primary server** (antigo "master") controla a configuração dos nós agentes. Ciclo: o agente envia **facts** (coletados pelo **Facter**: hostname, IP, SO...) e pede o **catálogo** → o servidor **compila** o catálogo do nó (a partir de manifests, módulos, facts e dados externos) → o agente **aplica** o catálogo, corrigindo recursos fora do estado desejado (ou só simula, em modo **no-op**) → envia um **report**.
  - Comunicação por **HTTPS com certificados SSL**; o Puppet tem **CA própria**, os agentes pedem certificado e o administrador assina (`puppetserver ca`). Porta padrão 8140 e execução periódica do agente (runinterval de 30 min): a confirmar na documentação.
  - **Linguagem declarativa (DSL própria)**: **resources** (pacote, arquivo, serviço, usuário...) descrevem um aspecto do sistema; **classes** agrupam recursos; **manifests** são arquivos **`.pp`** (UTF-8); **modules** organizam manifests, templates e arquivos (reuso via **Puppet Forge**, desenvolvimento com PDK). O manifest principal é o **site manifest** (`site.pp`). A ordem entre recursos é explícita por relações (`require`, `before`, `subscribe`, `notify`).
  - **Catálogo**: documento estático com todos os recursos e dependências de um nó. **Hiera**: dados de configuração hierárquicos separados do código. **PuppetDB**: armazena facts, catálogos e relatórios.
  - Modo `puppet apply` (compilação local, sem servidor) existe, mas a documentação atual não o recomenda como arquitetura principal.
- **Ansible** (Red Hat, código aberto, escrito em Python):
  - **Control node**: máquina onde se executam `ansible`, `ansible-playbook`, `ansible-vault` (pode rodar em *Execution Environments*). **Managed nodes** (hosts): alvos; normalmente **o Ansible não é instalado neles** (*agentless*, via SSH ou WinRM).
  - **Inventory**: lista de nós gerenciados (IPs, variáveis, **grupos**); estático (INI/YAML) ou dinâmico.
  - **Playbook**: arquivo **YAML** com uma ou mais **plays**. **Play**: mapeia hosts a uma **lista ordenada** de tasks (com variáveis e roles). **Task**: uma ação aplicada ao host, que chama um **module**; pode ser executada isoladamente como comando **ad hoc**. **Handler**: task que só roda quando **notificada** por outra task que resultou em **changed** (ex.: reiniciar serviço após mudar configuração).
  - **Module**: código copiado e executado no nó; pode ser escrito em **qualquer linguagem que retorne JSON** (oficiais em Python ou PowerShell). **Plugins** estendem o núcleo (*connection*, *filter*, *callback*). **Roles**: pacote reutilizável (tasks, handlers, variáveis, templates, arquivos). **Collections**: formato de distribuição (playbooks, roles, módulos, plugins) via **Ansible Galaxy**.
  - Modelo *push*: o control node empurra a configuração (o Puppet é tipicamente *pull*: o agente busca o catálogo).
- **Comparativo**:
  - Agente: Puppet **sim** (puppet-agent); Ansible **não** (SSH/WinRM).
  - Modelo: Puppet *pull* (agente periódico); Ansible *push* (sob demanda ou agendado; AWX/Automation Platform para agendamento).
  - Linguagem: Puppet DSL declarativa (`.pp`); Ansible YAML (playbooks).
  - Ordem: Puppet por **dependências** declaradas entre recursos; Ansible pela **sequência** das tasks.
  - Outros da mesma família: Chef (Ruby, *recipes/cookbooks*, com agente), SaltStack (*master/minion*, também *agentless* via salt-ssh).
- **Idempotência**: aplicar várias vezes leva ao mesmo estado; recursos/módulos verificam o estado atual antes de mudar (relatam `changed` só quando alteram).

## O que a banca cobra

- **FGV – STN 2024 (Auditor TI, Operação de Infraestrutura), q. 60**: sobre o Ansible comunitário, correta **C**: os *modules* podem ser escritos em qualquer linguagem que retorne JSON (Ruby, Python, bash). Erradas: (A) quem é arquivo YAML com *plays* é o **playbook**, não a task; (B) tasks de uma play rodam **em ordem**, não em paralelo aleatório; (D) inventory é **lista de hosts**, não coleção de módulos; (E) Ansible **não** exige agentes.
- **Não há, na base, questão sobre Puppet.** O tópico está no edital de referência (Infraestrutura em TI, item 11).
- Espere: agentless × agente; hierarquia playbook → play → task → module; handlers; inventory; ciclo facts → catálogo → aplicação → report do Puppet; manifests `.pp`, classes, módulos.

## Pegadinhas

- Ansible **não** instala agente nos nós; Puppet usa agente (`puppet-agent`).
- No Ansible, **playbook** contém plays, **play** contém tasks, **task** chama module. Inverter essa hierarquia é o erro clássico.
- Handler só executa se **notificado** por task com mudança, e (por padrão) ao fim da play.
- No Puppet, quem **compila** o catálogo é o **primary server**; o agente **aplica**. Facts são coletados pelo **Facter**, no nó.
- Manifests Puppet têm extensão **`.pp`**; playbooks Ansible são **`.yml`/`.yaml`**.
- No Puppet, as relações declaradas (`require`, `before`, `subscribe`, `notify`) mandam na ordem; recursos sem relação seguem, nas versões atuais, a ordem do manifest (configuração `ordering = manifest`, a confirmar). Não confie na posição para dependências reais.
