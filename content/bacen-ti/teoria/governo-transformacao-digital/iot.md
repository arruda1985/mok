---
status: revisado
fontes:
  - MQTT.org | https://mqtt.org/
  - RFC 7252 - The Constrained Application Protocol (CoAP) | https://www.rfc-editor.org/rfc/rfc7252.html
  - LoRa Alliance - What is LoRaWAN | https://lora-alliance.org/about-lorawan-old/
  - McMahan et al. (2017) - Communication-Efficient Learning of Deep Networks from Decentralized Data | https://arxiv.org/abs/1602.05629
---
## Resumo

**Internet das Coisas (IoT)** é a interconexão de objetos físicos dotados de sensores, atuadores, processamento e comunicação, que coletam e trocam dados. Questões cobram arquitetura em camadas (sensores/edge/cloud), protocolos leves (MQTT, CoAP), redes LPWAN (LoRaWAN, NB-IoT), RTOS e aprendizado federado.

## Conceitos

- **Arquitetura em 3 níveis**: **Sensores/dispositivos** (coletam grandezas físicas e convertem em sinais digitais; atuadores agem no ambiente) → **Edge/borda/fog** (processamento **local**, filtragem, baixa latência, gateways) → **Cloud** (armazenamento **centralizado**, análise, big data, IA, aplicações). Outro modelo comum: percepção, rede, aplicação.
- **Protocolos de aplicação**:
  - **MQTT** (padrão OASIS): mensageria **publish/subscribe** via **broker**, sobre TCP; leve, para banda limitada e redes instáveis; tópicos; QoS 0, 1, 2.
  - **CoAP** (RFC 7252): "protocolo de transferência web especializado" para nós restritos; modelo **REST** (GET/POST/PUT/DELETE, URIs), sobre **UDP**, baixo overhead, suporte a multicast.
  - Outros: AMQP, XMPP, DDS, HTTP/REST, LwM2M.
- **Conectividade**:
  - **LPWAN** (baixo consumo, longo alcance, **baixa taxa de dados**): **LoRaWAN** (0,3 a 50 kbps segundo a LoRa Alliance; com modulação LoRa ~0,3–11 kbps), Sigfox, **NB-IoT** e LTE-M (celulares, 3GPP).
  - Curto alcance: Bluetooth Low Energy, Zigbee (IEEE 802.15.4, malha), Z-Wave, RFID/NFC, Wi-Fi.
  - **M2M** (machine-to-machine), cartões SIM M2M.
- **RTOS** (sistema operacional de tempo real): garante tempos de resposta **previsíveis/determinísticos** para tarefas críticas em sistemas embarcados (ex.: FreeRTOS, Zephyr).
- **Aprendizado federado**: vários dispositivos treinam **colaborativamente** um modelo de IA mantendo os **dados locais**; só atualizações do modelo são agregadas no servidor (privacidade).
- **Desafios**: segurança (senhas padrão, firmware desatualizado, botnets como Mirai), privacidade, interoperabilidade, energia, escala. **IIoT** (Indústria 4.0), gêmeos digitais.

## O que a banca cobra

- **FGV – STN 2024 (Auditor TI, Transformação Digital)**:
  - Q5: sensores = coleta de dados físicos; cloud = centraliza armazenamento e análise; edge = processamento local → **1 – 3 – 2** (B).
  - Q6: V – V – F – V (A). RTOS (V), MQTT pub/sub leve (V), LoRaWAN com "altas taxas de dados" (**F** — baixa taxa), CoAP RESTful (V).
  - Q7: treinamento colaborativo mantendo dados locais → **Aprendizado Federado** (A).

## Pegadinhas

- LoRaWAN = longo alcance + baixo consumo + **baixa** taxa de dados.
- MQTT usa **broker** e pub/sub sobre TCP; CoAP é request/response REST sobre **UDP**.
- Edge processa localmente; cloud centraliza — não inverter.
- Aprendizado federado ≠ "colaborativo" genérico: o termo técnico é *federated learning*.
