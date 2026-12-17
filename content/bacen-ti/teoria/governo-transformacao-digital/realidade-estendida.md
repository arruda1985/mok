---
status: revisado
fontes:
  - Milgram & Kishino (1994) - A Taxonomy of Mixed Reality Visual Displays | https://web.cs.wpi.edu/~gogo/courses/imgd5100/papers/Milgram_IEICE_1994.pdf
  - Wikipedia - Reality–virtuality continuum | https://en.wikipedia.org/wiki/Reality%E2%80%93virtuality_continuum
---
## Resumo

**Realidade Estendida (XR)** é o termo guarda-chuva para **Realidade Virtual (RV/VR)**, **Realidade Aumentada (RA/AR)** e **Realidade Mista (RM/MR)**. Baseia-se no **contínuo realidade-virtualidade** de Milgram e Kishino (1994). A FGV cobra classificar aplicações (RA × RV), dispositivos e técnicas de renderização.

## Conceitos

- **Contínuo de Milgram e Kishino (1994)**: de um ambiente **totalmente real** a um **totalmente virtual**; tudo entre os extremos é **realidade mista** — **realidade aumentada** (predomina o real, com elementos virtuais sobrepostos) e **virtualidade aumentada** (predomina o virtual, com elementos do mundo real).
- **RV**: imersão em ambiente **totalmente sintético**, isolando o usuário do mundo real (HMDs como Meta Quest). Usos: simulação e treinamento (evacuação, voo, cirurgia).
- **RA**: sobrepõe conteúdo digital ao mundo real visto por câmera de **smartphone/tablet** ou por **óculos inteligentes (smart glasses)** transparentes. Usos: manutenção guiada com modelos 3D/vista explodida, navegação, varejo.
- **RM**: objetos virtuais ancorados e interativos com o ambiente real (ex.: HoloLens; Apple Vision Pro usa *video passthrough*).
- **Parâmetros técnicos**: **latência movimento-fóton** (*motion-to-photon*) — tempo entre o movimento da cabeça e a atualização da imagem; latência alta causa enjoo (*cybersickness*); taxa de atualização (Hz), taxa de quadros (FPS), campo de visão (FoV), resolução, rastreamento 3DoF × 6DoF.
- **Foveated rendering**: renderiza em alta qualidade só a região para onde o usuário olha (fóvea) e reduz a qualidade na periferia, diminuindo custo computacional; a versão dinâmica usa **eye/gaze tracking** para localizar o olhar (definição consolidada da literatura; fonte primária específica a confirmar).
- Outros termos: *ray tracing*, *ambient occlusion*, *global illumination* (técnicas de iluminação, não de foco do olhar); *haptics*; metaverso.

## O que a banca cobra

- **FGV – STN 2024 (Auditor TI, Transformação Digital)**:
  - Q19: só I correta → **I, apenas** (A). I: tablet sobrepondo modelo virtual ao equipamento = RA (V). II: ambiente virtual imersivo para simular evacuação é **RV**, não RA (F). III: smart glasses são dispositivos de **RA**, não RV (F).
  - Q20 (Apple Vision Pro, tempo para alteração da imagem ser percebida): **anulada** (motivo a confirmar; o conceito pedido se aproxima da latência fóton/movimento-fóton).
  - Q21: concentrar a renderização onde o olhar está focado → **Foveated Rendering** (A). *Gaze tracking* é o rastreamento que viabiliza a técnica, não a técnica de renderização em si.

## Pegadinhas

- Imersão total em ambiente sintético = **RV**, mesmo que simule o mundo real.
- Smart glasses (transparentes) = **RA**; HMD fechado = RV.
- Foveated rendering ≠ gaze tracking (um usa o outro).
- Realidade mista é o espectro entre real e virtual, não sinônimo exato de RA.
