---
status: revisado
fontes:
  - OWASP Top 10:2025 | https://top10.owasp.org/2025/0x00_2025-Introduction
  - OWASP Cross Site Scripting (XSS) | https://owasp.org/www-community/attacks/xss/
  - NIST CSRC Glossary | https://csrc.nist.gov/glossary
  - Cartilha de Segurança para Internet (CERT.br) | https://cartilha.cert.br/
---
## Resumo

Ataques exploram vulnerabilidades (falhas de software, configuração ou pessoas) para comprometer CID. A banca cobra a **identificação do ataque pela descrição**: malware (vírus, worm, trojan, ransomware, spyware/keylogger, rootkit, backdoor, bot), ataques de rede (DoS/DDoS, spoofing, sniffing, MitM), engenharia social (phishing) e ataques a aplicações (XSS, SQL injection, CSRF).

## Conceitos

- **Vírus**: se anexa a arquivo/programa hospedeiro e depende de execução. **Worm**: se propaga sozinho pela rede explorando vulnerabilidades, sem hospedeiro. **Cavalo de Troia**: parece legítimo e executa ação maliciosa oculta. **Backdoor**: acesso remoto oculto. **Rootkit**: esconde a presença do invasor. **Bot/botnet**: máquinas controladas remotamente (C&C), muito usadas em DDoS e spam.
- **Ransomware**: criptografa (ou exfiltra) dados e cobra resgate. **Spyware/keylogger**: captura dados/teclas. **Adware**: exibe propaganda.
- **DoS**: esgota recursos de um alvo a partir de uma origem; **DDoS**: a partir de muitas máquinas (botnet). Tipos: volumétrico (UDP flood, amplificação DNS/NTP), protocolo (SYN flood), camada de aplicação (HTTP flood).
- **Spoofing**: falsificação de identidade/informação (IP, MAC/ARP, DNS, e-mail, caller ID). **Sniffing**: captura e leitura de tráfego (eficaz contra tráfego não cifrado). **MitM**: atacante se interpõe na comunicação (ARP spoofing, falso AP). **DMA attack**: acesso direto à memória via portas de alta velocidade (Thunderbolt/FireWire).
- **Phishing** (genérico), *spear phishing* (direcionado), *whaling* (alto escalão), *smishing* (SMS), *vishing* (voz), *pharming* (redireciona via DNS envenenado).
- **XSS**: injeção de script no navegador da vítima via dado não tratado refletido/armazenado no HTML. Tipos: refletido, armazenado (persistente), DOM-based. Prevenção: **codificação/escape de saída** conforme contexto + validação/sanitização de entrada + CSP.
- **SQL injection**: dados do usuário interpretados como SQL. Prevenção: consultas parametrizadas (*prepared statements*), menor privilégio no BD.
- **CSRF**: força o navegador autenticado da vítima a enviar requisição indesejada (prevenção: token anti-CSRF, SameSite cookie).
- **Zero-day**: vulnerabilidade sem correção disponível. **CVE**: identificador público de vulnerabilidade; **CVSS**: pontuação de severidade.
- **OWASP Top 10:2025**: A01 Broken Access Control; A02 Security Misconfiguration; A03 Software Supply Chain Failures; A04 Cryptographic Failures; A05 Injection (inclui XSS); A06 Insecure Design; A07 Authentication Failures; A08 Software or Data Integrity Failures; A09 Security Logging & Alerting Failures; A10 Mishandling of Exceptional Conditions.

## O que a banca cobra

- **STN 2024 q.11** — spoofing = "falsificar informações ou identidades, geralmente com intenções fraudulentas" (**A**). Distratores descrevem DMA attack, ransomware, RAT/bot e sniffing.
- **STN 2024 q.12** — controlar vários servidores para enviar requisições e exaurir um servidor web = **DDoS** (**C**).
- **SEF-MG 2023 q.40** — log com `?mensagem=<script>document.write("<iframe ...>")</script>` refletido no HTML = **Cross-site Scripting (XSS)** (**C**). Distratores: DDoS, SQL injection, MitM, phishing.
- **BCB 2024 (Cebraspe) q.68** — XSS explora falhas na entrada de dados e a prevenção requer sanitização das entradas: **Certo**.
- Padrão FGV: cenário curto → nome do ataque; malware vs. ataque de rede.

## Pegadinhas

- DDoS é ataque à **disponibilidade**; não é malware (o malware é o bot que o viabiliza).
- Worm não precisa de hospedeiro nem de ação do usuário; vírus precisa.
- Sniffing = escutar; spoofing = falsificar. MitM normalmente combina os dois.
- Na prova "XSS" aparece com `<script>` no parâmetro; "SQL injection" aparece com `' OR 1=1 --`.
- Na versão 2025 do OWASP, XSS continua dentro de *Injection* (A05) e SSRF foi incorporado a A01.
