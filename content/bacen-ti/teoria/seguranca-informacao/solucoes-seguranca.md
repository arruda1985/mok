---
status: revisado
fontes:
  - iptables(8) man page | https://ipset.netfilter.org/iptables.man.html
  - iptables-extensions(8) man page | https://ipset.netfilter.org/iptables-extensions.man.html
  - NIST SP 800-41 Rev. 1 (Guidelines on Firewalls) | https://csrc.nist.gov/pubs/sp/800/41/r1/final
  - NIST SP 800-94 (Guide to IDPS) | https://csrc.nist.gov/pubs/sp/800/94/final
---
## Resumo

Soluções de segurança: **firewall** (filtro de pacotes, *stateful*, proxy/aplicação, NGFW), **IDS/IPS**, **WAF**, **proxy**, **antimalware/EDR/XDR**, **SIEM/SOAR**, **DLP**, **VPN**, **NAC**, **honeypot**, **sandbox**, **PAM**. No Linux, o firewall clássico é o **iptables** (netfilter); sucessor: nftables.

## Conceitos

- **Firewall de filtragem de pacotes** (estático/stateless): decide por IP, porta, protocolo, interface. **Stateful**: acompanha estado das conexões. **Proxy/gateway de aplicação**: intermedia na camada 7. **NGFW**: inspeção profunda, identificação de aplicação, IPS integrado.
- **iptables** — tabelas: **filter** (padrão; cadeias INPUT, FORWARD, OUTPUT), nat (PREROUTING, INPUT, OUTPUT, POSTROUTING), mangle, raw, security.
  - Comandos: `-A` acrescenta no **fim** da cadeia; `-I` insere (sem número, no **início**); `-D` apaga regra; `-F` limpa regras; `-N` cria cadeia de usuário; `-X` apaga cadeia de usuário vazia; `-P` política padrão (ACCEPT/DROP).
  - Correspondências: `-p` protocolo, `-s` origem, `-d` destino, `-i` interface de entrada, `--dport`/`--sport` (extensões tcp/udp).
  - Alvos: **ACCEPT**, **DROP** (descarta silenciosamente), **REJECT** (descarta e responde com erro; extensão), RETURN, LOG.
  - Bloquear SSH de qualquer origem: `iptables -I INPUT -p tcp --dport 22 -j DROP`. Primeira regra que casa vence → ordem importa.
- **IDS × IPS**: IDS detecta/alerta (fora de linha); IPS bloqueia (em linha). Assinatura × anomalia.
- **WAF**: protege aplicações web (XSS, SQLi) na camada 7. **Proxy reverso**: frente aos servidores; **forward proxy**: saída dos usuários (filtro de conteúdo/URL).
- **SIEM**: coleta, correlação e alertas sobre logs; **SOAR**: orquestração/automação da resposta.
- **EDR/XDR**: detecção e resposta em endpoints (e em múltiplas camadas); antivírus tradicional = assinaturas.
- **DLP**: impede vazamento de dados (em uso, em trânsito, em repouso). **CASB**: controle de uso de nuvem.
- **Honeypot/honeynet**: isca para atrair e estudar atacantes. **Sandbox**: execução isolada de arquivos suspeitos.
- **UTM**: appliance que agrega firewall, IPS, antivírus, filtro web, VPN.

## O que a banca cobra

- **STN 2024 q.15** — bloquear SSH (porta 22) para qualquer IP: `iptables -I INPUT -p tcp --dport 22 -j DROP` (**D**). Erradas: A (ICMP com "IP" 0.0.0.22), B (`-D OUTPUT ... ACCEPT` apaga regra de saída), C (ACCEPT de uma rede), E (`-X` apaga cadeia, não adiciona regra; e OUTPUT é saída).
- **TCE-GO 2024 q.83** (seguranca-redes) — IDS alerta × IPS bloqueia.

## Pegadinhas

- Tráfego **entrando** no servidor = cadeia **INPUT**; saindo dele = OUTPUT; roteado através = FORWARD.
- Sem `-s`, a regra vale para **qualquer** origem.
- `-I` (início) tem precedência sobre regras existentes; `-A` pode ficar depois de um ACCEPT e não ter efeito.
- SSH usa **TCP** 22, não ICMP/UDP.
- DROP não avisa o cliente; REJECT envia ICMP/TCP RST.
