---
status: rascunho
fontes:
  - Microsoft Learn – Active Directory Domain Services overview | https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview
  - Microsoft Learn – FSMO roles | https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/fsmo-roles
  - Microsoft Learn – Kerberos authentication overview | https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview
  - Microsoft Learn – DNS in Windows and Windows Server | https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-overview
  - Microsoft Learn – What is DHCP Server in Windows Server? | https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/dhcp-top
  - Microsoft Learn – DHCP failover | https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/dhcp-failover
  - Microsoft Learn – Network Policy Server (NPS) overview | https://learn.microsoft.com/en-us/windows-server/networking/technologies/nps/nps-top
  - Microsoft Learn – Active Directory Certificate Services overview | https://learn.microsoft.com/en-us/windows-server/identity/ad-cs/active-directory-certificate-services-overview
---
## Resumo

No Windows Server, os serviços de rede de uma organização giram em torno do **Active Directory Domain Services (AD DS)**: diretório hierárquico de objetos (usuários, computadores, grupos), com autenticação **Kerberos**, administração por políticas (GPO) e replicação entre **controladores de domínio (DCs)**. O **DNS** é indispensável ao AD (localização de DCs). O **DHCP** distribui configuração IP. O **NPS** é o servidor/proxy **RADIUS** da Microsoft, e o **AD CS** é a PKI (certificados).

## Conceitos

- **AD DS**:
  - **Diretório**: armazena objetos (contas de usuário e computador, servidores, impressoras, volumes) e os disponibiliza a usuários e administradores autorizados; segurança integrada por **autenticação de logon** e **controle de acesso** aos objetos.
  - **Esquema** (*schema*): define classes de objetos e atributos. **Catálogo global** (GC): informação (réplica parcial) de **todos** os objetos da floresta, para buscas entre domínios. Mecanismo de **consulta e índice** e serviço de **replicação**: todos os DCs de um domínio têm cópia completa do diretório do domínio.
  - **Multimaster**: alterações podem ser feitas em qualquer DC (conflitos: *last writer wins*). Para operações sensíveis existem as 5 funções **FSMO**:
    - Por **floresta**: **Schema master** (único que altera o esquema) e **Domain naming master** (adiciona/remove domínios).
    - Por **domínio**: **RID master** (distribui blocos de RIDs para formar SIDs), **PDC emulator** (fonte de **tempo** do domínio para o Kerberos, recebe preferencialmente trocas de senha, processa **bloqueio de conta**) e **Infrastructure master** (atualiza referências entre domínios; não deve ficar em servidor GC, salvo se todos os DCs forem GC).
  - Estrutura lógica: **floresta** → **árvores** → **domínios** → **unidades organizacionais (OUs)**; relações de **confiança** (*trusts*). Estrutura física: **sites** e DCs. **GPOs** são vinculadas a site, domínio ou OU (ordem de aplicação LSDOU: local, site, domínio, OU, a confirmar na documentação de Group Policy).
  - **LDAP** é o protocolo de acesso ao diretório (portas 389 / 636 LDAPS; GC 3268/3269).
- **Kerberos no AD**: protocolo de autenticação v5 com três partes: cliente, serviço e **KDC**, que roda **em todo DC** e usa o banco do AD DS. No logon o cliente obtém um **TGT**; para acessar um serviço, pede ao KDC um **ticket de serviço** e o apresenta ao serviço, que autentica sem consultar o DC a cada conexão. Oferece **SSO**, **delegação** e **autenticação mútua** (o NTLM não autentica o servidor). Depende de **relógios sincronizados**.
- **DNS no Windows Server**: instalado automaticamente ao criar floresta/domínio; é o mecanismo de **localização de DCs** (registros SRV). Recursos: **zonas integradas ao AD** (atualizações seguras e replicação pelo AD), **atualizações dinâmicas**, **DNSSEC**, **encaminhadores e encaminhadores condicionais**, cache, **políticas de DNS** (por IP do cliente, horário etc.), anycast. Tipos de zona: primária, secundária, *stub*; pesquisa direta e reversa.
- **DHCP Server**:
  - Fornece IP, máscara, gateway (opção Router), servidores DNS, nome de domínio etc. por **concessão** (*lease*). Processo **DORA**: Discover, Offer, Request, Ack (UDP 67 servidor / 68 cliente; RFCs 2131/2132, baseado no BOOTP).
  - **Escopo** (faixa de endereços de uma sub-rede), **exclusões**, **reservas** (IP fixo por MAC/ID do cliente), opções, **políticas** (por MAC, classe de fornecedor/usuário).
  - **Autorização no AD**: impede servidores DHCP não autorizados (*rogue*). **Agente de retransmissão** (*relay*, `ip helper-address`) dispensa um servidor por sub-rede, já que roteadores não repassam broadcast.
  - **DHCP failover**: **exatamente dois** servidores por relação; só **DHCPv4** (não IPv6); modos **load balance** (padrão, 50:50 por *hash* do MAC, RFC 3074) e **hot standby** (ativo + reserva, que fica com 5% dos endereços por padrão); usa **MCLT**; comunicação por **TCP 647**; exige relógios sincronizados (diferença máxima de 1 minuto).
- **RADIUS / NPS**:
  - **RADIUS** (RFCs 2865/2866): protocolo cliente-servidor de **AAA** (autenticação, autorização e contabilização) para acesso à rede. Os **clientes RADIUS** são os servidores de acesso (APs Wi-Fi, switches 802.1X, VPN, dial-up), **não** os usuários finais. Portas UDP 1812 (autenticação) e 1813 (contabilização).
  - **NPS** (função NPAS) é a implementação Microsoft de **servidor RADIUS** e **proxy RADIUS**. Usa o AD DS (ou SAM local) para validar credenciais, autoriza por **políticas de rede** e pelas propriedades de discagem da conta e registra contabilização em arquivo ou SQL Server. Como proxy, encaminha pedidos por **políticas de solicitação de conexão** (ex.: pelo *realm* do usuário) a **grupos de servidores RADIUS remotos**, também para balancear carga. **Não está disponível no Server Core.** NAP foi descontinuado (não existe a partir do Windows Server 2016).
- **AD CS (certificados)**: função que emite e gerencia certificados de PKI. CAs **raiz** e **subordinadas** (tipos *enterprise*, integrada ao AD com modelos, e *standalone*: a confirmar na documentação de tipos de CA), **Web Enrollment**, **Online Responder** (OCSP: responde o status de revogação de um certificado), NDES (certificados para dispositivos de rede sem conta de domínio), atestação de chave TPM, serviços web de inscrição. Usos: S/MIME, Wi-Fi seguro, VPN, IPsec, EFS, logon por *smart card*, SSL/TLS, assinatura digital. GPO pode definir quem recebe que tipo de certificado.

## O que a banca cobra

- **Cebraspe – BCB 2024 (Analista TI), item 104** (classificado em *protocolos-aplicacao*): o LDAP é comumente utilizado em serviços de diretório como o Microsoft Active Directory e é capaz de autenticar usuários em aplicativos → **Certo**.
- **Cebraspe – BCB 2024, item 110** (em *so-windows-linux*): Windows Admin Center = ferramentas com interface web para configurar recursos do Windows Server → **Certo**.
- **Não há, na base, questão FGV classificada neste tópico.** O tema está no edital de referência (Infraestrutura em TI, item 3).
- Espere: funções FSMO e catálogo global; papel do DNS no AD; DORA, reservas, relay e failover DHCP; RADIUS/NPS (AAA, clientes RADIUS, proxy); Kerberos (TGT, KDC no DC); AD CS e OCSP.

## Pegadinhas

- **Floresta** é a fronteira de segurança do AD; domínio é fronteira de administração/replicação. Schema master e Domain naming master são **um por floresta**; RID, PDC e Infrastructure, **um por domínio**.
- **PDC emulator** é a referência de tempo e de bloqueio de conta, não um "controlador primário" único que grava tudo: o AD é multimaster.
- Sem DNS funcionando, clientes não encontram DCs e o logon no domínio falha.
- Cliente RADIUS = equipamento de acesso (AP, switch, VPN), não a estação do usuário.
- DHCP failover: no máximo **2** servidores e **só IPv4**; *load balance* é o modo padrão.
- O NPS **não** roda em Server Core.
- Kerberos exige relógio sincronizado (o PDC emulator da raiz da floresta é a fonte de tempo).
