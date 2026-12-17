---
status: revisado
fontes:
  - RFC 1213 (MIB-II) | https://www.rfc-editor.org/rfc/rfc1213
  - RFC 3416 (Protocol Operations for SNMPv2) | https://www.rfc-editor.org/rfc/rfc3416
  - RFC 3411 (Architecture for SNMP Management Frameworks) | https://www.rfc-editor.org/rfc/rfc3411
  - RFC 3414 (User-based Security Model for SNMPv3) | https://www.rfc-editor.org/rfc/rfc3414
  - RFC 2578 (SMIv2) | https://www.rfc-editor.org/rfc/rfc2578
---
## Resumo

Gerência de redes com **SNMP**: um **gerente** (NMS) consulta/configura **agentes** nos dispositivos, que expõem objetos definidos na **MIB** (estruturada pela **SMI**, identificados por **OID** em árvore). Operações: GET/GETNEXT/GETBULK (leitura), SET (escrita), **TRAP/INFORM** (notificações assíncronas do agente). Portas UDP **161** (consultas ao agente) e **162** (traps ao gerente).

## Conceitos

- **Componentes**: gerente, agente, MIB, protocolo SNMP. **SMI**: regras/tipos para definir objetos (ASN.1). **MIB**: base de objetos gerenciáveis (não é protocolo).
- **MIB-II (RFC 1213)**, sob `mib-2` (1.3.6.1.2.1): **system (1)**, **interfaces (2)**, **at (3)** — *Address Translation*, tabela que mapeia endereços de rede (IP) a endereços físicos (**tabela ARP**); **ip (4)**, **icmp (5)**, **tcp (6)**, **udp (7)**, **egp (8)**, transmission (10), **snmp (11)**. O grupo **at** é *deprecated* (substituído por `ipNetToMediaTable` no grupo ip).
- **PDUs (RFC 3416)**: GetRequest, GetNextRequest, **GetBulkRequest** (SNMPv2, varre tabelas grandes), Response, SetRequest, **InformRequest** (notificação **confirmada**), **SNMPv2-Trap** (notificação **não confirmada**), Report. Trap e Inform são originados pelo agente/entidade notificadora, sem solicitação do gerente.
- **Versões**: **SNMPv1** e **v2c** — autenticação por *community string* em texto claro; **SNMPv3** — **USM** (autenticação e privacidade/cifração por usuário) e **VACM** (controle de acesso por visão).
- **Modelo FCAPS (ISO)**: Falhas, Configuração, Contabilização (*accounting*), Desempenho (*performance*), Segurança.
- **RMON**: MIB de monitoramento remoto (estatísticas de segmento). Alternativas modernas: NETCONF/YANG, telemetria, NetFlow/IPFIX (fluxos), syslog.

## O que a banca cobra

- **TCE-GO 2024 q.77** — objeto MIB que define informações sobre a **tabela ARP** = **at** (**C**). Distratores: sys(tem), if (interfaces), ip, icmp.
- **STN 2024 q.57** — agente avisa o gerente sobre evento não previsto por **TRAP** (**E**). GET, GETBULK, GETNEXT e SET são iniciados pelo gerente.

## Pegadinhas

- Trap: agente → gerente, **UDP 162**, sem confirmação; Inform: com confirmação. Get/Set: gerente → agente, **UDP 161**.
- MIB é base de informações, não protocolo (o enunciado da TCE-GO chama de "protocolo MIB" — imprecisão da banca).
- GETBULK não existe no SNMPv1.
- *Community string* não é segurança forte; só o SNMPv3 cifra.
