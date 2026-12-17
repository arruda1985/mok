---
status: revisado
fontes:
  - RFC 3227 (Guidelines for Evidence Collection and Archiving) | https://www.rfc-editor.org/rfc/rfc3227
  - NIST SP 800-86 (Integrating Forensic Techniques into Incident Response) | https://csrc.nist.gov/pubs/sp/800/86/final
  - NC 21/IN01/DSIC/GSIPR (coleta e preservação de evidências) | https://www.gov.br/gsi/pt-br/ssic/legislacao/NC21.pdf
  - NIST CSRC Glossary | https://csrc.nist.gov/glossary
---
## Resumo

Forense computacional = identificar, coletar, preservar, analisar e documentar evidências digitais de modo que tenham validade (inclusive jurídica). Pilares: **ordem de volatilidade**, **cadeia de custódia**, **integridade por hash**, trabalhar sobre **cópias** (imagem bit a bit). Auditoria de TI usa técnicas como análise de logs, revisão de código, análise estática/dinâmica de binários e CAATs.

## Conceitos

- **Fases (NIST SP 800-86)**: coleta → exame → análise → relatório.
- **Ordem de volatilidade (RFC 3227)**, do mais para o menos volátil: (1) registradores, cache; (2) **tabela de roteamento, cache ARP, tabela de processos, estatísticas do kernel, memória (RAM)**; (3) sistemas de arquivos temporários; (4) disco; (5) logs/monitoramento remotos; (6) configuração física, topologia de rede; (7) mídias de arquivamento (backups).
- **RFC 3227 – princípios**: não desligar antes de coletar (desligar destrói dados voláteis; scripts de shutdown podem apagar evidências); coletar antes de analisar; minimizar alterações (inclusive *timestamps* de acesso); usar ferramentas confiáveis em mídia somente leitura; anotar tudo (data/hora, UTC ou local); cópias bit a bit e análise sobre a cópia.
- **Cadeia de custódia**: documentar onde, quando e por quem a evidência foi encontrada, coletada, manuseada, armazenada e transferida.
- **Integridade**: calcular hash (SHA-256; MD5/SHA-1 ainda aparecem, mas têm colisões) da imagem original e da cópia; **efeito avalanche** — 1 bit alterado produz hash completamente diferente e imprevisível. *Write blocker* impede escrita na mídia original.
- **Análise de malware/binário**: **estática** (sem executar: *disassembly* para Assembly, decompilação, strings, assinaturas) × **dinâmica** (executar em *sandbox* e observar comportamento). Engenharia reversa usa *disassemblers*/*debuggers*.
- **Fuzzing**: entrada malformada/aleatória automatizada para achar falhas. **Pentest** caixa preta (sem conhecimento interno), branca, cinza.
- **Auditoria de TI**: trilhas de auditoria (logs) protegidas e sincronizadas (NTP); CAATs (técnicas de auditoria assistidas por computador); evidência suficiente, relevante e confiável.

## O que a banca cobra

- **TCE-SC 2026 q.92** — analisar código Assembly de executável sem fonte e **sem executá-lo** = **Disassembly** (**C**). Distratores: análise dinâmica com sandbox (executa), fuzzing, pentest caixa preta, hash MD5.
- **TCE-SC 2026 q.96** — alterar 1 bit de imagem de 1 TB → SHA-256 "mudará de forma drástica e imprevisível" (**B**, efeito avalanche). Distratores: hash idêntico por "compressão", muda só o último caractere, gera mais rápido, SHA-256 "restaura o bit".
- **TCE-SC 2026 q.100** — ordem de volatilidade: capturar primeiro **conteúdo da RAM e tabelas de roteamento** (**B**, conforme RFC 3227). Distratores: logs em SSD, backups em fita, configuração de BIOS/UEFI, cabeamento/topologia física.

## Pegadinhas

- Desligar a máquina comprometida antes de capturar RAM destrói evidências voláteis.
- Hash não corrige nada; só detecta alteração. Um hash diferente invalida a correspondência com a evidência original.
- Disassembly = estática; sandbox = dinâmica.
- Backups em fita e topologia física estão no **fim** da ordem de volatilidade.
