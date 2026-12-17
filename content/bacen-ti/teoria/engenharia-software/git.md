---
status: revisado
fontes:
  - Pro Git (PT-BR) | https://git-scm.com/book/pt-br/v2
  - Documentação oficial do Git | https://git-scm.com/docs
  - git-pull | https://git-scm.com/docs/git-pull
  - git-reset | https://git-scm.com/docs/git-reset
---
## Resumo

Git é um sistema de controle de versão **distribuído**: cada clone tem o histórico completo. Trabalha com *commits* imutáveis, ramos baratos e três áreas (diretório de trabalho, *staging*, repositório).

## Conceitos

- **Áreas**: *working directory* → `git add` → *staging area/index* → `git commit` → repositório local → `git push` → remoto.
- **Comandos essenciais**: `init`, `clone`, `status`, `add`, `commit`, `log`, `diff`, `branch`, `switch`/`checkout`, `merge`, `rebase`, `fetch`, `pull` (= `fetch` + integração do ramo remoto), `push`, `stash`, `tag`, `reset`, `revert`, `cherry-pick`.
- **merge × rebase**: *merge* preserva o histórico e cria *merge commit*; *rebase* reaplica commits sobre outra base, deixando histórico linear (não reescreva histórico já publicado).
- **reset × revert**: `reset` move o ponteiro do ramo (reescreve histórico). Modos: `--soft` mantém index e diretório de trabalho; `--mixed` (**padrão**) reseta o index e mantém o diretório de trabalho; `--hard` sobrescreve index **e** diretório de trabalho; `revert` cria um **novo commit** que desfaz outro (seguro em ramo compartilhado).
- **Fluxos**: Git Flow, GitHub Flow, *trunk-based development* (alinhado a CI/CD); *pull/merge request* e revisão de código.
- Desfazer na área de *staging*: `git restore --staged <arquivo>`, `git rm --cached`. *Fast-forward merge*: avança o ponteiro sem criar *merge commit*.
- `.gitignore`, *hooks*, submódulos, `HEAD`, conflitos de *merge*.

## O que a banca cobra

- **Não houve item de Git na prova Cebraspe de 2024**; o tópico está no edital de referência (Engenharia de Software, item 11).
- **FGV SEF-MG 2023, q. 19**: descartar commits feitos só localmente e voltar ao estado do remoto → **`git reset`** (A), na forma `git reset --hard origin/<ramo>` (ou `@{u}`). `revert` não descarta: cria commits novos; `clean` remove arquivos não rastreados; `stash` guarda alterações não commitadas; `git discard` não existe.
- Espere questões conceituais (merge × rebase, reset × revert, fetch × pull, áreas do Git) ou ligadas a CI/CD e fluxos de ramificação.

## Pegadinhas

- `git pull` = `fetch` + integração: classicamente "fetch + merge" (é como o Pro Git e as bancas descrevem), mas pode ser `rebase` (`--rebase`/`pull.rebase`) ou *fast-forward* (`--ff-only`, o padrão nas versões atuais, que falha se os históricos divergiram).
- `git revert` não apaga histórico; `reset --hard` descarta alterações locais.
- Git ≠ GitHub/GitLab (esses são plataformas de hospedagem).
