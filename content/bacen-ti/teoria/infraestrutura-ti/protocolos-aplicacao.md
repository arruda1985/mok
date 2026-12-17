---
status: revisado
fontes:
  - RFC 9110 - HTTP Semantics | https://www.rfc-editor.org/rfc/rfc9110.html
  - RFC 5321 - Simple Mail Transfer Protocol | https://www.rfc-editor.org/rfc/rfc5321.html
  - RFC 4511 - LDAP: The Protocol | https://www.rfc-editor.org/rfc/rfc4511.html
---
## Resumo

Protocolos de **camada de aplicação** (modelo TCP/IP) definem como aplicações trocam mensagens: HTTP/HTTPS (web), SMTP/POP3/IMAP (e-mail), DNS (nomes), DHCP (configuração de IP), FTP/SFTP, SSH, SNMP (gerência), LDAP (diretório), NTP (tempo). A banca cobra função de cada protocolo, portas e comandos básicos (SMTP).

## Conceitos

- **HTTP** (porta 80; HTTPS = HTTP sobre TLS, 443): requisição/resposta, sem estado. Métodos GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS. Códigos: 1xx informativo, 2xx sucesso, 3xx redirecionamento, 4xx erro do cliente (404, 401, 403), 5xx erro do servidor (500, 503). HTTP/2 multiplexa streams; HTTP/3 roda sobre QUIC (UDP). **Webmail** usa HTTP entre navegador e servidor web, mas a transferência entre servidores de e-mail é **SMTP**.
- **E-mail**:
  - **SMTP** (25 entre servidores; 587 submissão; 465 SMTPS): **envio/transferência**. Sessão: cliente envia **EHLO** (ou **HELO**, forma antiga; servidores devem aceitar ambos) → **MAIL FROM** → **RCPT TO** (1+) → **DATA** (mensagem termina com linha contendo apenas ".") → **QUIT**.
  - **POP3** (110/995): baixa mensagens (em geral remove do servidor). **IMAP** (143/993): acessa e sincroniza mensagens mantidas no servidor.
- **LDAP** (389; LDAPS 636): protocolo de acesso a **serviços de diretório** (estrutura hierárquica: DN, OU, CN). Usado pelo **Active Directory**, OpenLDAP; permite **autenticar** usuários (operação *bind*) e consultar atributos.
- **DNS** (53, UDP e TCP): resolve nomes; registros A, AAAA, CNAME, MX (servidor de e-mail), NS, PTR, TXT, SOA.
- **DHCP** (UDP 67/68): processo DORA (Discover, Offer, Request, Ack).
- **Outros**: FTP (20/21), SSH (22), Telnet (23), SNMP (161/162 traps), NTP (123), RDP (3389), Kerberos (88), SMB (445).

## O que a banca cobra

- **FGV – STN 2024 (Auditor TI, Operação de Infraestrutura), Q19**: comando do handshake inicial SMTP após a conexão → **HELO** (C). (EHLO é a forma estendida/atual; BEGIN não existe; MAIL/RCPT/DATA vêm depois.)
- **Cebraspe – BCB 2024 (Analista TI)**: HTTP acessa páginas web **e** envia/recebe e-mails com servidores de e-mail → **Errado** (item 103: e-mail é SMTP/POP/IMAP); LDAP usado no Active Directory e capaz de autenticar usuários → **Certo** (item 104).

## Pegadinhas

- SMTP **envia**; POP3/IMAP **recuperam**. HTTP não é protocolo de transferência de e-mail.
- Ordem SMTP: HELO/EHLO → MAIL → RCPT → DATA → QUIT.
- LDAP é protocolo; Active Directory é o serviço de diretório da Microsoft (usa LDAP e Kerberos).
- DNS usa UDP **e** TCP (transferência de zona e respostas grandes).
