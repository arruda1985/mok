---
status: revisado
fontes:
  - ONF - Software-Defined Networking (SDN) Definition | https://opennetworking.org/sdn-definition/
  - ONF - Framework for SDN: Scope and Requirements | https://opennetworking.org/wp-content/uploads/2014/10/Framework_for_SDN_-Scope_and_Requirements.pdf
---
## Resumo

Classificação de redes por abrangência (PAN, LAN, MAN, WAN) e arquiteturas modernas: **SDN** (redes definidas por software), que **separa o plano de controle do plano de dados** e centraliza logicamente o controle em um **controlador** programável; SD-WAN e NFV aplicam ideias semelhantes à WAN e às funções de rede.

## Conceitos

- **LAN**: rede local, mesma área física (prédio/campus), cabeada (Ethernet, IEEE 802.3) ou sem fio (Wi-Fi, IEEE 802.11). **MAN**: metropolitana. **WAN**: longa distância, interliga LANs/MANs (operadoras, MPLS, Internet). **PAN**: pessoal (Bluetooth). **VLAN** (802.1Q): segmentação lógica da LAN.
- **SDN (ONF)**:
  - Separação física do **plano de controle** (decide rotas/políticas) do **plano de encaminhamento/dados** (switches só encaminham conforme regras).
  - **Controlador** logicamente centralizado (ex.: OpenDaylight, ONOS) com visão global da rede.
  - **Programabilidade**: aplicações configuram a rede via APIs.
  - **Interface southbound**: controlador ↔ dispositivos (ex.: **OpenFlow**, padronizado pela ONF). **Northbound**: aplicações ↔ controlador (APIs REST).
  - **Vantagens**: flexibilidade, agilidade, automação, gerência centralizada, escalabilidade, independência de fornecedor. **Riscos**: controlador como ponto único de falha/alvo de ataque, latência de controle.
- **NFV** (virtualização de funções de rede): firewalls, roteadores, balanceadores como software em servidores comuns — complementar à SDN.
- **SD-WAN**: aplicação de SDN à WAN; gerencia múltiplos enlaces (MPLS, banda larga, 4G/5G) com políticas centralizadas.

## O que a banca cobra

- **Não há questão FGV deste tópico na base**; as questões existentes são do Cebraspe (BCB 2024): "principais desvantagens da SDN são alto custo de manutenção, baixa flexibilidade e escalabilidade e difícil gerenciamento" → **Errado** (item 109: flexibilidade, escalabilidade e gerência centralizada são **vantagens**); LAN = computadores interligados por cabos ou rádio no mesmo local físico; WAN = interligação de LANs → **Certo** (item 111).
- Para FGV, espere: separação controle/dados, papel do controlador, OpenFlow, SD-WAN, diferenças LAN/MAN/WAN.

## Pegadinhas

- SDN **não** elimina o plano de dados; separa e centraliza o **controle**.
- OpenFlow é interface **southbound**, não northbound.
- SDN ≠ NFV: SDN separa controle; NFV virtualiza funções (podem coexistir).
- LAN pode ser sem fio (WLAN) — o critério é a abrangência geográfica, não o meio.
