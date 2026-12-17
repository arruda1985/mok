---
status: revisado
fontes:
  - RFC 4301 (Security Architecture for IP) | https://www.rfc-editor.org/rfc/rfc4301
  - RFC 4302 (AH) | https://www.rfc-editor.org/rfc/rfc4302
  - RFC 4303 (ESP) | https://www.rfc-editor.org/rfc/rfc4303
  - RFC 8200 (IPv6) | https://www.rfc-editor.org/rfc/rfc8200
  - RFC 5746 (TLS Renegotiation Indication Extension) | https://www.rfc-editor.org/rfc/rfc5746
  - RFC 8446 (TLS 1.3) | https://www.rfc-editor.org/rfc/rfc8446
  - NIST SP 800-94 (Guide to IDPS) | https://csrc.nist.gov/pubs/sp/800/94/final
---
## Resumo

Segurança de redes combina **criptografia em camadas** (IPsec na rede, TLS no transporte/aplicação, WPA2/WPA3 no enlace sem fio), **controle de perímetro e segmentação** (firewall, DMZ, VLAN, NAC) e **detecção/prevenção** (IDS/IPS). A FGV cobra IPsec (AH × ESP, transporte × túnel), VPN/TLS, IDS × IPS e segurança Wi-Fi.

## Conceitos

- **IPsec** (RFC 4301): segurança na camada de rede, para **IPv4 e IPv6**. Implementações **MUST** suportar ESP e **MAY** suportar AH.
  - **AH** (protocolo IP 51): integridade, autenticação da origem e anti-replay; **sem confidencialidade**; autentica também partes imutáveis do cabeçalho IP (incompatível com NAT).
  - **ESP** (protocolo IP 50): **confidencialidade** + integridade/autenticação/anti-replay.
  - **Modo transporte**: protege o *payload* (camada superior); cabeçalho IP original mantido (host a host). **Modo túnel**: encapsula **o pacote IP inteiro** em novo cabeçalho (gateway a gateway, VPN site a site).
  - **SA** (associação de segurança, unidirecional; identificada por SPI), **SPD** (políticas: descartar/ignorar/proteger), **SAD**; chaves via **IKEv2**.
  - No IPv6, AH e ESP são **cabeçalhos de extensão** (RFC 8200); no IPv4 são identificados pelo campo *Protocol*. IPsec deixou de ser obrigatório em todo nó IPv6 (RFC 6434/8504 → "SHOULD").
- **VPN**: túnel cifrado sobre rede pública. Tipos: IPsec (site a site/acesso remoto), **SSL/TLS VPN** (via navegador ou cliente; ex.: OpenVPN), WireGuard. SSL está obsoleto; o protocolo atual é **TLS**.
- **TLS**: handshake negocia versão, cifras e chaves; autentica servidor por certificado. **Renegociação segura** (RFC 5746) permite renegociar parâmetros numa conexão existente sem encerrá-la; o **TLS 1.3 proíbe renegociação** (usa KeyUpdate/post-handshake auth).
- **IDS** (detecta e alerta; passivo) × **IPS** (em linha, bloqueia ativamente). NIDS/HIDS; detecção por **assinatura** (conhecidos) × **anomalia** (comportamento; mais falsos positivos). IDS pode (e costuma) ser posicionado na **DMZ**.
- **DMZ**: sub-rede entre Internet e rede interna com servidores públicos. **NAC** (ex.: 802.1X): verifica dispositivo/usuário antes de dar acesso (postura, patches) → contribui para gestão de vulnerabilidades.
- **Wi-Fi**: WEP (RC4, quebrado) → WPA (TKIP, transitório) → **WPA2** (AES-CCMP) → **WPA3** (SAE no lugar de PSK, proteção de quadros de gerência). Modos **Personal** (PSK/SAE) e **Enterprise** (**802.1X + EAP** com servidor RADIUS; EAP-TLS, PEAP).
- **Outros**: SSH (22), HTTPS (443), DNSSEC (autenticidade/integridade do DNS, não confidencialidade), segmentação por VLAN, *port security*, proteção contra ARP spoofing (DAI).

## O que a banca cobra

- **TCE-GO 2024 q.79** (V/F) — (F) "túnel não protege o cabeçalho IP e transporte protege o pacote inteiro" — invertido; (F) "ESP só autentica e AH dá privacidade" — invertido; (V) suporta IPv4 e IPv6 e só no IPv6 ESP/AH são cabeçalhos de extensão → **F–F–V** (**D**).
- **TCE-GO 2024 q.82** — I (VPN e VPN-SSL criam conexões seguras; VPN-SSL usa SSL) **V**; II (SSL exclusivo para web, não funciona com VPN) **F**; III (renegociação segura no TLS ajusta parâmetros sem encerrar a conexão) **V** → **C**.
- **TCE-GO 2024 q.83** — "IDS monitora e alerta; IPS atua ativamente para bloquear" (**E**). Erradas: mesma função; IDS não funciona em DMZ; NAC não contribui para gestão de vulnerabilidades.
- **TCE-GO 2024 q.84** — Wi-Fi seguro: **WPA2 + EAP** (802.1X) (**C**). Erradas: só EAP "pela antiguidade", WPA2 com WEP, WPA para velocidade, conexões anônimas.

## Pegadinhas

- AH **não cifra**; ESP cifra. Túnel protege o pacote **inteiro**; transporte, só o payload.
- EAP não é cifra; é framework de **autenticação** usado com 802.1X.
- WEP e WPA/TKIP são inseguros; WPA3 é o atual.
- "SSL VPN" é nome comercial; na prática usa TLS.
