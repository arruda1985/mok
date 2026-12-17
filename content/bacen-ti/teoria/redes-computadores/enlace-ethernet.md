---
status: revisado
fontes:
  - RFC 826 (Ethernet Address Resolution Protocol) | https://www.rfc-editor.org/rfc/rfc826
  - IEEE 802.3 Ethernet Working Group | https://www.ieee802.org/3/
  - IEEE 802.1D (MAC Bridges) / 802.1Q | https://www.ieee802.org/1/
  - ITU-T I.361 (B-ISDN ATM layer specification) | https://www.itu.int/rec/T-REC-I.361
---
## Resumo

A camada de enlace entrega quadros entre nós vizinhos: enquadramento, endereçamento físico (MAC), detecção de erros (CRC/FCS) e controle de acesso ao meio. **Ethernet (IEEE 802.3)** domina as LANs; **pontes/switches** (camada 2) aprendem MACs e encaminham quadros; **ARP** mapeia IPv4 → MAC; **STP** evita laços; **VLAN (802.1Q)** segmenta logicamente. Tecnologias de WAN legadas (ATM, Frame Relay) ainda aparecem em prova.

## Conceitos

- **Subcamadas**: LLC (802.2) e MAC.
- **Quadro Ethernet**: preâmbulo (7) + SFD (1) + MAC destino (6) + MAC origem (6) + Tipo/Comprimento (2) + dados (**46–1500**) + FCS/CRC-32 (4). Quadro mínimo 64 bytes; MTU 1500.
- **MAC**: 48 bits (24 bits OUI do fabricante); broadcast `FF:FF:FF:FF:FF:FF`.
- **CSMA/CD**: Ethernet half-duplex (hubs) — detecta colisão e usa *backoff* exponencial binário. Em full-duplex com switch não há colisão.
- **ARP** (RFC 826): mapeamento **dinâmico** IPv4 → MAC; *request* em broadcast, *reply* em unicast; cache ARP. **RARP** (inverso, obsoleto), **ARP gratuito**; no IPv6 isso é feito pelo **NDP** (ICMPv6).
- **Ponte transparente** (802.1D): opera em **modo promíscuo** (aceita todos os quadros de todas as LANs conectadas), aprende por **backward learning** (MAC de origem → porta), encaminha/filtra pelo MAC de destino, inunda (*flood*) destinos desconhecidos; transparente aos hosts. **STP** (802.1D)/RSTP (802.1w) elimina laços elegendo ponte raiz e bloqueando portas.
- **Switch** = ponte multiportas; modos *store-and-forward* (verifica CRC), *cut-through*, *fragment-free*. Cada porta = domínio de colisão; VLAN = domínio de broadcast.
- **VLAN 802.1Q**: tag de 4 bytes com VID de 12 bits (até 4094 VLANs úteis); portas *access* × *trunk*.
- **Dispositivos por camada**: hub/repetidor (física), ponte/switch (enlace), roteador (rede).
- **ATM**: **células de tamanho fixo de 53 bytes** (5 de cabeçalho + 48 de dados); orientado a conexão (circuitos virtuais identificados por **VPI/VCI** — sabe-se a qual conexão cada célula pertence); **entrega em ordem**, mas **não garante entrega** (células podem ser descartadas); opera sobre fibra (SONET/SDH) e outros meios.
- **Erros**: paridade, checksum, **CRC**; correção (Hamming). Protocolos de janela: stop-and-wait, Go-Back-N, Selective Repeat.
- **PPP**: enlace ponto a ponto (LCP, NCP; autenticação PAP/CHAP).

## O que a banca cobra

- **STN 2024 q.54** — mapeamento dinâmico de IPv4 para MAC = **ARP** (**A**). Distratores: ICMP, IMAP, RTP, XMPP.
- **STN 2024 q.55** — ponte transparente "opera em modo promíscuo, aceitando cada frame transmitido em todas as LANs com que está conectada" (**A**). Erradas: examina endereços de **rede** (isso é roteador); conecta protocolos de transporte diferentes (gateway); converte IPv6↔IPv4; amplifica sinal (repetidor).
- **STN 2024 q.58** — ATM "**nunca entrega células fora de ordem**" (**B**). Erradas: sempre entrega todas (não garante); células de tamanho variável (fixo, 53 B); não permite saber a conexão (VPI/VCI permite); só cobre (não).
- **TCE-GO 2024 q.75** (roteamento-interconexao) — hub: física; roteador: rede; switch e ponte: enlace.

## Pegadinhas

- ARP resolve IP→MAC; DNS resolve nome→IP; DHCP atribui IP.
- Ponte/switch olham MAC (camada 2); roteador olha IP (camada 3).
- ATM: ordem garantida, entrega não.
- Switch separa domínios de **colisão**, não de **broadcast** (isso exige VLAN/roteador).
