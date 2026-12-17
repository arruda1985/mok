---
status: revisado
fontes:
  - IEEE 802.11 Working Group | https://www.ieee802.org/11/
  - Wi-Fi Alliance – Generational Wi-Fi User Guide | https://www.wi-fi.org/system/files/Generational_Wi-Fi_User_Guide_202304.pdf
  - IEEE – The Evolution of Wi-Fi Technology and Standards | https://standards.ieee.org/uncategorized/the-evolution-of-wi-fi-technology-and-standards
  - HPE Aruba – Wi-Fi generations | https://arubanetworking.hpe.com/techdocs/aos/wifi-design-deploy/generations/overview/
---
## Resumo

Redes sem fio usam ondas eletromagnéticas (rádio, micro-ondas, infravermelho, luz/laser). WLANs seguem **IEEE 802.11** (Wi-Fi), com acesso ao meio **CSMA/CA** e técnicas de transmissão **FHSS, DSSS/HR-DSSS, OFDM** e, nas gerações atuais, **OFDMA/MIMO**. Segurança: WPA2/WPA3 (ver seguranca-redes).

## Conceitos

- **Meios (Tanenbaum, cap. 2)**: rádio (omnidirecional, atravessa paredes, baixa frequência); **micro-ondas** (viajam em linha reta → antenas **alinhadas com precisão**, visada direta, sofrem com chuva em frequências altas); **infravermelho** (curto alcance, **não atravessa paredes** — útil para controles remotos e evita interferência entre salas); **laser/óptico no espaço livre** (alta banda, mas **não atravessa chuva/neblina** e sofre com correntes de convecção); **ondas milimétricas** (alta banda, alcance curto, sinal **diminui** com a distância). **Satélite**: GEO (~36 mil km, atraso de ida e volta ~250–280 ms), MEO, LEO (baixo atraso) — atraso nunca é nulo.
- **Técnicas de transmissão**:
  - **FHSS**: salta de frequência segundo sequência **pseudoaleatória conhecida** por transmissor e receptor (semente compartilhada).
  - **DSSS**: espalha cada bit por uma sequência de *chips* (802.11 original, 1–2 Mbps); **HR-DSSS** (802.11b, até 11 Mbps, código CCK).
  - **OFDM**: divide a banda em **múltiplas subportadoras ortogonais** que transmitem dados em paralelo/independente (802.11a/g/n/ac). **OFDMA** (802.11ax): subportadoras repartidas entre usuários.
  - **CDMA**: todos transmitem ao mesmo tempo na mesma banda, separados por códigos ortogonais (dividir em canais e *slots* de tempo descreve FDMA/TDMA, p.ex. GSM).
- **Padrões 802.11**: b (2,4 GHz, 11 Mbps, HR-DSSS); a (5 GHz, 54 Mbps, OFDM); g (2,4 GHz, 54 Mbps, OFDM); n = **Wi-Fi 4** (2,4/5 GHz, MIMO); ac = **Wi-Fi 5** (5 GHz, MU-MIMO); ax = **Wi-Fi 6** (2,4/5 GHz; **6E** inclui 6 GHz; OFDMA); be = **Wi-Fi 7** (2,4/5/6 GHz, canais de 320 MHz, 4K-QAM, MLO; certificação desde 2024).
- **CSMA/CA**: evita colisões (não detecta); usa espera aleatória (*backoff*), ACK e opcionalmente **RTS/CTS** (resolve terminal oculto). DIFS/SIFS.
- **Arquitetura**: modo infraestrutura (AP, BSS, ESS, SSID) × ad hoc (IBSS). Quadros de gerência (beacon, probe, association), controle (RTS, CTS, ACK) e dados.
- **Outras**: Bluetooth (802.15.1, PAN, 2,4 GHz, FHSS), Zigbee (802.15.4), WiMAX (802.16), redes celulares (4G LTE, 5G).

## O que a banca cobra

- **STN 2024 q.51** — "na transmissão de micro-ondas, as antenas de transmissão e recepção devem estar **alinhadas com o máximo de precisão**" (**B**). Erradas: infravermelho atravessa prédios; laser atravessa chuva/neblina; sinal milimétrico aumenta com a distância; atraso de satélite nulo.
- **STN 2024 q.59** — "**OFDM** divide a largura de banda em múltiplas portadoras ortogonais que enviam dados de forma independente" (**D**). Erradas: CDMA com canais e *slots* (FDMA/TDMA); FHSS com sequência "desconhecida por ambos" (é conhecida); DSSS com 2 canais; HR-DSSS com "transmissão difusa".

## Pegadinhas

- Wi-Fi usa CSMA/**CA**; Ethernet clássica usa CSMA/**CD**.
- FHSS: sequência pseudoaleatória **compartilhada** (senão o receptor não acompanharia).
- Infravermelho **não** atravessa paredes; isso é vantagem de segurança/interferência.
- Wi-Fi 5 é só 5 GHz; Wi-Fi 6E/7 usam 6 GHz.
