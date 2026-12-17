---
status: revisado
fontes:
  - man7 - chmod(1) | https://man7.org/linux/man-pages/man1/chmod.1.html
  - man7 - route(8) | https://man7.org/linux/man-pages/man8/route.8.html
  - man7 - link(2) | https://man7.org/linux/man-pages/man2/link.2.html
  - man7 - cgroups(7) | https://man7.org/linux/man-pages/man7/cgroups.7.html
  - man7 - dpkg(1) | https://man7.org/linux/man-pages/man1/dpkg.1.html
  - Microsoft Learn - NTFS overview | https://learn.microsoft.com/en-us/windows-server/storage/file-server/ntfs-overview
  - Microsoft Learn - Windows Admin Center overview | https://learn.microsoft.com/en-us/windows-server/manage/windows-admin-center/overview
---
## Resumo

Tópico de administração de **Linux** (comandos, permissões, links, pacotes, rotas, recursos do kernel) e **Windows Server** (NTFS, Active Directory, ferramentas de gerência). A FGV cobra comandos práticos e características de sistemas de arquivos.

## Conceitos

- **Permissões Linux**: `rwx` para dono (u), grupo (g), outros (o). Octal: r=4, w=2, x=1. `chmod 644` = rw-r--r--; `755` = rwxr-xr-x; `600` = rw-------. `chown` (dono), `chgrp`, `umask`. Bits especiais: SUID (4), SGID (2), sticky (1, ex.: `/tmp`).
- **Comandos de arquivo**: `cat a b > c` (concatena em c; `>>` acrescenta), `cp`, `mv`, `rm`, `touch` (cria/atualiza data), `more`/`less`, `head`/`tail`, `grep`, `find`, `ls -l`, `ln`.
- **Links**:
  - **Físico (hard link)**: outro nome para o mesmo inode; **não** pode apontar para diretório (EPERM) nem cruzar sistemas de arquivos (EXDEV); o conteúdo permanece enquanto existir ao menos um link. No Linux, `link(2)` só proíbe diretórios: é possível criar hard link para arquivo especial (dispositivo, FIFO, socket).
  - **Simbólico (`ln -s`)**: arquivo que contém o caminho do alvo; **pode** cruzar sistemas de arquivos e apontar para diretórios; quebra se o alvo for apagado.
- **Pacotes**: `dpkg` é ferramenta de nível médio (instala `.deb`, **verifica** mas **não resolve/baixa** dependências); `apt`/`apt-get` é o front-end que resolve dependências. RPM: `rpm` × `yum`/`dnf`.
- **Rotas**: `route add -net 224.0.0.0 netmask 240.0.0.0 dev eth0` direciona todo o multicast (classe D, 224.0.0.0/4) pela eth0 (exemplo da própria man page). Moderno: `ip route add`.
- **Kernel**: **cgroups** limitam/contabilizam recursos (CPU, memória, E/S) de grupos de processos; **namespaces** isolam visão (PID, rede, mount); juntos são base dos contêineres. `chroot` muda o diretório raiz aparente; `seccomp` filtra chamadas de sistema; `ipcs` lista recursos IPC.
- **Processos e serviços**: `ps`, `top`, `kill`, `nice`, `systemctl start|enable|status`, `journalctl`.
- **NTFS** (Windows): **journaling** (log transacional para restaurar consistência após falha), ACLs, cotas, compressão, criptografia (EFS; BitLocker no volume), arquivos esparsos, links simbólicos e *hard links*, nomes longos armazenados em Unicode, com alias 8.3 para compatibilidade (o limite usual de 255 caracteres por nome não aparece explícito na doc atual da Microsoft — a confirmar), caminhos estendidos de ~32.767 caracteres via API Unicode, cluster padrão de 4 KB (volume/arquivo máx. 16 TB) e volumes de até 8 PB (Windows Server 2019+ / Windows 10 1709+, com cluster de 2048 KB; versões anteriores: 256 TB).
- **Windows Server**: Active Directory (domínios, OUs, GPO), DNS/DHCP, Hyper-V, Failover Clustering, PowerShell. **Windows Admin Center**: gerência **baseada em navegador** de servidores e clusters, incluindo implantar e gerenciar **clusters hiperconvergentes**.

## O que a banca cobra

- **FGV – STN 2024 (Auditor TI, Operação de Infraestrutura)**:
  - Q56: rotas multicast (classe D) pela eth0 → `route add -net 224.0.0.0 netmask 240.0.0.0 dev eth0` (E).
  - Q61: NTFS → **usa journaling** para evitar corrupção (B). Erradas: nomes limitados a 128 caracteres; arquivo sem metadados; "não admite links simbólicos nem esparsos".
  - Q62: juntar dois arquivos em um → `cat trecho.txt fragmento.txt > documento.txt` (C).
  - Q63: dono lê/edita, demais só leem → `chmod 644` (E).
  - Q67: recurso do kernel para limitar recursos de processos → **cgroups** (A).
- **FGV – TCE-GO 2024 (Analista TI), Q73** (links): V – F – V (D): hard link não vale para diretório (V pela banca); link simbólico exige mesmo FS (F); conteúdo permanece se houver hard link (V). Atenção: a afirmativa I diz "nem arquivo especial, apenas arquivos regulares", o que é impreciso no Linux (hard link para arquivo de dispositivo/FIFO é permitido); a banca a considerou V, e de todo modo F – F – V não está entre as alternativas, então D é a única coerente.
- **Cebraspe – BCB 2024**: Windows Admin Center (navegador, clusters hiperconvergentes) → **Certo** (item 110); `dpkg` instala dependências automaticamente → **Errado** (item 112).

## Pegadinhas

- **Hard link** não cruza sistema de arquivos; **simbólico** cruza.
- `dpkg` não resolve dependências; `apt` resolve.
- `>` sobrescreve, `>>` acrescenta; `touch` não copia conteúdo.
- 644: dono 6 (rw), grupo 4 (r), outros 4 (r).
- Multicast = 224.0.0.0 a 239.255.255.255 → máscara 240.0.0.0 (/4).
- cgroups **limitam** recursos; namespaces **isolam**; chroot só muda a raiz.
