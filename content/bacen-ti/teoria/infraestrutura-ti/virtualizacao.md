---
status: revisado
fontes:
  - NIST ITL Bulletin (mar/2018) - Security Recommendations for Hypervisor Deployment | https://csrc.nist.gov/CSRC/media/Publications/Shared/documents/itl-bulletin/itlbul2018-03.pdf
  - NIST SP 800-125 - Guide to Security for Full Virtualization Technologies | https://csrc.nist.gov/pubs/sp/800/125/final
  - Clark et al. (NSDI 2005) - Live Migration of Virtual Machines | https://www.usenix.org/legacy/events/nsdi05/tech/full_papers/clark/clark_html/index.html
  - Popek & Goldberg (1974) - Formal Requirements for Virtualizable Third Generation Architectures | https://course.ece.cmu.edu/~ece845/docs/p412-popek.pdf
  - Microsoft Learn - Hyper-V Architecture | https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/architecture
---
## Resumo

**Virtualização** permite que um único hardware hospede várias **máquinas virtuais (VMs)** isoladas, cada uma com seu SO convidado, controladas por um **hipervisor** (VMM). Base da nuvem IaaS. Contêineres são virtualização no nível do SO (compartilham o kernel do host).

## Conceitos

- **Hipervisor tipo 1 (nativo/bare metal)**: roda **diretamente sobre o hardware**, sem SO hospedeiro subjacente (ex.: VMware ESXi, Microsoft Hyper-V, Xen, KVM — KVM é integrado ao kernel Linux).
- **Hipervisor tipo 2 (hospedado)**: roda **sobre um SO hospedeiro** convencional, usando seus drivers, processos e sistema de arquivos (ex.: VirtualBox, VMware Workstation).
- **Técnicas**: **virtualização total** (SO convidado sem modificação; tradução binária ou suporte de hardware Intel VT-x/AMD-V); **paravirtualização** (SO convidado modificado faz *hypercalls*, ex.: Xen clássico); virtualização assistida por hardware.
- **Requisitos de Popek e Goldberg (1974)**: um VMM deve garantir **equivalência** (o programa se comporta como na máquina real), **controle de recursos** (o VMM controla totalmente memória, periféricos e processador) e **eficiência** (a maioria das instruções não privilegiadas roda direto no hardware). Teorema: a arquitetura é virtualizável se as instruções sensíveis forem subconjunto das privilegiadas (Popek e Goldberg, CACM, jul. 1974).
- **Recursos de gerência**: *snapshots*, clonagem, *templates*, *overcommit* de memória/CPU, *ballooning*, alta disponibilidade (reinício em outro host), DRS/balanceamento.
- **Migração ao vivo (live migration)**: move uma VM **em execução** entre hosts físicos com interrupção mínima. Técnica clássica **pré-cópia** (*pre-copy*): copia iterativamente as páginas de memória enquanto a VM roda, recopiando as páginas "sujas", e encerra com breve fase *stop-and-copy* (Clark et al., 2005, no Xen: dezenas a centenas de ms de *downtime*). Alternativa: pós-cópia (*post-copy*).
- **Outros tipos**: virtualização de armazenamento (SAN, vSAN), de rede (switches virtuais, NFV), de desktop (VDI), de aplicação.
- **Contêiner × VM**: contêiner compartilha o kernel do host (mais leve, inicia em segundos); VM traz SO completo (isolamento mais forte).

## O que a banca cobra

- **FGV – STN 2024 (Auditor TI, Operação de Infraestrutura), Q64**: hipervisor tipo 1 → **executado diretamente sobre o hardware (bare metal), sem SO subjacente** (B). As demais alternativas descrevem tipo 2 (usa drivers, processos e arquivos do hospedeiro) ou são falsas (SO convidado e hospedeiro iguais não é exigência).
- **Cebraspe – BCB 2024, item 105**: em nuvens IaaS, migra-se VMs operacionais com pré-cópia de memória (live migration) → **Certo**.

## Pegadinhas

- Tipo 1 = bare metal; tipo 2 = sobre SO hospedeiro. Hyper-V é baseado em hipervisor (tipo 1) mesmo quando habilitado "a partir" do Windows: o hipervisor fica entre o hardware e os SOs, e o Windows passa a rodar na **partição raiz (pai)**, que cria as partições filhas dos convidados (Microsoft Learn, *Hyper-V Architecture*).
- Virtualização **não** exige SO convidado igual ao hospedeiro (exceto contêineres, que compartilham o kernel).
- Paravirtualização exige SO convidado modificado; virtualização total não.
- Live migration ≠ migração a frio (VM desligada).
