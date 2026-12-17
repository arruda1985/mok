---
status: revisado
fontes:
  - OWASP Top 10:2025 | https://top10.owasp.org/2025/0x00_2025-Introduction
  - OWASP – Fuzzing | https://owasp.org/www-community/Fuzzing
  - OWASP Cheat Sheet Series | https://cheatsheetseries.owasp.org/
  - OWASP Web Security Testing Guide | https://owasp.org/www-project-web-security-testing-guide/
  - RFC 6797 (HSTS) | https://www.rfc-editor.org/rfc/rfc6797
---
## Resumo

Segurança de aplicações web trata de falhas como controle de acesso quebrado, injeção (SQL, comandos, XSS), falhas criptográficas e de autenticação, configuração insegura e cadeia de suprimentos. Referência central: **OWASP** (Top 10, ASVS, WSTG, Cheat Sheets). Testes: **SAST** (estático, código), **DAST** (dinâmico, aplicação rodando), **IAST**, **fuzzing**, pentest; proteção em produção: **WAF**.

## Conceitos

- **OWASP Top 10:2025**: A01 Broken Access Control; A02 Security Misconfiguration; A03 Software Supply Chain Failures; A04 Cryptographic Failures; A05 Injection; A06 Insecure Design; A07 Authentication Failures; A08 Software or Data Integrity Failures; A09 Security Logging & Alerting Failures; A10 Mishandling of Exceptional Conditions. (Top 10:2021: A01 Broken Access Control, A02 Cryptographic Failures, A03 Injection, ..., A10 SSRF.)
- **Injeção (SQLi, OS command, LDAP)**: prevenir com consultas parametrizadas, APIs seguras, validação por lista de permissão, menor privilégio.
- **XSS**: refletido, armazenado, DOM; prevenir com **codificação de saída contextual**, sanitização de HTML, **CSP**, cookies `HttpOnly`.
- **CSRF**: token sincronizador, cookie `SameSite`, verificação de origem. **SSRF**: servidor induzido a fazer requisições internas (validar/whitelist de destinos).
- **IDOR / controle de acesso**: checar autorização no servidor a cada requisição; negar por padrão.
- **Sessão**: IDs aleatórios, regenerar no login, expiração, cookies `Secure`/`HttpOnly`/`SameSite`.
- **Cabeçalhos de segurança**: `Strict-Transport-Security` (HSTS, força HTTPS), `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options`/`frame-ancestors` (anti-clickjacking).
- **Fuzzing (OWASP)**: técnica de teste (geralmente caixa preta) que injeta de forma **automatizada** grande volume de dados **malformados/semimalformados ou aleatórios** para encontrar falhas de implementação (crashes, erros, exceções). Tipos: baseado em mutação × geração; *dumb* × *smart*.
- **WAF**: filtra HTTP na camada 7 (regras como OWASP CRS); complementa, não substitui código seguro.
- **Supply chain**: SCA/SBOM, dependências atualizadas, integridade de pacotes e pipelines (A03 e A08).

## O que a banca cobra

- **BCB 2024 (Cebraspe) q.67** — "Fuzzing é teste que insere **poucos** dados **não aleatórios** esperando erro 500": **Errado** (fuzzing usa **muitos** dados malformados/aleatórios, automatizados; qualquer falha/comportamento anômalo interessa).
- **BCB 2024 q.68** e **SEF-MG 2023 q.40** (ver ataques-vulnerabilidades): XSS e sua prevenção por tratamento de entrada/saída.
- Nenhuma questão FGV específica deste tópico na base; espere Top 10, XSS × CSRF × SQLi, cabeçalhos e SAST × DAST.

## Pegadinhas

- XSS ataca o **usuário/navegador**; SQLi ataca o **banco de dados**; CSRF abusa da sessão **autenticada** da vítima.
- HTTPS não impede XSS nem SQLi.
- WAF não corrige a vulnerabilidade; só mitiga.
- SAST não precisa executar a aplicação; DAST não precisa do código-fonte.
- Lista oficial mudou em 2025 (supply chain entrou em A03; SSRF absorvido em A01; nova A10 sobre tratamento de exceções).
