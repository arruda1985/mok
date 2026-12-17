---
status: revisado
fontes:
  - OWASP Top 10 (2025) | https://top10.owasp.org/2025
  - OWASP Cheat Sheet Series | https://cheatsheetseries.owasp.org/
  - OWASP ASVS | https://owasp.org/www-project-application-security-verification-standard/
  - RFC 6585 — HTTP 429 | https://www.rfc-editor.org/rfc/rfc6585
---
## Resumo

Práticas para construir software resistente a ataques: validar entradas, controlar acesso, proteger dados, limitar abuso e testar segurança durante o desenvolvimento. A referência-padrão é o **OWASP**.

## OWASP Top 10 (visão geral)

**Edição 2021** (provável base da prova de 2024): controle de acesso quebrado, falhas criptográficas, **injeção** (SQL, comandos; *XSS* entrou nesta categoria em 2021), design inseguro, configuração incorreta de segurança, componentes vulneráveis e desatualizados, falhas de identificação e autenticação, falhas de integridade de software e dados, falhas de registro e monitoramento, **SSRF**.

**Edição 2025** (vigente no site do OWASP): A01 controle de acesso quebrado (agora inclui **SSRF**), A02 configuração incorreta, A03 **falhas na cadeia de suprimentos de software**, A04 falhas criptográficas, A05 injeção, A06 design inseguro, A07 falhas de autenticação, A08 falhas de integridade de software ou dados, A09 falhas de registro e alertas, A10 **tratamento incorreto de condições excepcionais**. Saiba qual edição o edital cita.

## Práticas de desenvolvimento seguro

- **Validação de entrada** (lista de permitidos) e **codificação de saída** (contra XSS); **consultas parametrizadas** (contra SQL injection).
- **Mínimo privilégio**, **defesa em profundidade**, *fail secure*, *secure by default*.
- **Gestão de segredos** fora do código; senhas com *hash* lento e *salt* (Argon2id, scrypt, bcrypt, PBKDF2).
- **Limitação de taxa (*rate limiting*)** e *throttling*: reduzir a velocidade de resposta / bloquear excesso de requisições mitiga força bruta e negação de serviço; o servidor pode sinalizar com **HTTP 429 Too Many Requests** (RFC 6585; uso opcional, pode trazer `Retry-After`).
- **Modelagem de ameaças** (STRIDE) no design; **revisão de código**, SAST/DAST/SCA na pipeline.
- **Logs** sem dados sensíveis; tratamento de erros sem vazar detalhes internos.

## O que a banca cobra

- **Rate limiting / redução de velocidade de resposta** como prevenção de ataques que levam ao **HTTP 429** (item certo).
- **XSS e XXE são vulnerabilidades/ataques, não "controles e boas práticas"** — item errado por tratar ataque como boa prática.
- **FGV SEF-MG 2023, q. 21**: `eval()` em JavaScript executa texto como código → associado a **XSS** (C), sobretudo XSS baseado em DOM quando a entrada vem do usuário.
- **FGV SEF-MG 2023, q. 42**: ferramenta que analisa automaticamente o **código-fonte** (sem executar) é **SAST**; concatenar `$_GET['id']` direto na consulta SQL é **SQL Injection** → B. DAST testa a aplicação em execução; IAST instrumenta a aplicação durante a execução.
- Relação entre ataque e **controle** correspondente (XSS → codificação de saída; SQLi → consulta parametrizada; CSRF → *token* anti-CSRF).

## Pegadinhas

- Listar uma vulnerabilidade (XSS, XXE, injeção) como se fosse medida de proteção.
- Confundir validação de entrada (no servidor) com validação só no cliente — esta não é segurança.
