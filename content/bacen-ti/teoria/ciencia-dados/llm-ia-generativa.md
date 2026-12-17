---
status: revisado
fontes:
  - Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (2020) | https://arxiv.org/abs/2005.11401
  - Prompt Engineering Guide — Techniques | https://www.promptingguide.ai/techniques
  - Prompt Engineering Guide — Chain-of-Thought | https://www.promptingguide.ai/techniques/cot
  - OpenAI API Reference — Chat (temperature, top_p) | https://developers.openai.com/api/reference/resources/chat
  - OpenAI — Assistants API migration guide | https://developers.openai.com/api/docs/assistants/migration
  - Google ML — Generative models | https://developers.google.com/machine-learning/gan/generative
---
## Resumo

IA generativa cria conteúdo novo (texto, imagem, áudio, vídeo). **LLMs** são modelos Transformer pré-treinados em grandes corpora que preveem o próximo *token*; ajustados por *fine-tuning*/RLHF e controlados por *prompts* e parâmetros de amostragem. **RAG** conecta o LLM a bases externas (via banco vetorial) para reduzir alucinação e usar dados atualizados/privados.

## Conceitos

- **Modelos generativos** capturam p(X, Y) ou p(X) e geram novas instâncias; **discriminativos** modelam p(Y|X). Famílias generativas: **VAE** (autocodificadores variacionais), **GAN** (redes adversariais: gerador × discriminador), modelos de **difusão**, **Transformers** autoregressivos (GPT). MLP e retropropagação **não** são "categorias de modelos generativos" (são arquitetura genérica e algoritmo de treino).
- **LLM**: tokens, janela de contexto, *embeddings*, atenção; pré-treino → ajuste por instruções → RLHF. **Alucinação**: resposta plausível mas falsa.
- **Parâmetros de amostragem** (API OpenAI): `temperature` 0–2 (padrão 1) — valores maiores (0,8) deixam a saída mais aleatória/diversa; menores (0,2) mais focada/determinística. `top_p` (amostragem por núcleo) restringe aos tokens que somam a massa de probabilidade p. Recomenda-se alterar um **ou** outro, não ambos.
- **Engenharia de prompt**: **zero-shot** (só a instrução, **sem exemplos**); **few-shot** (alguns exemplos no prompt — sem re-treino); **Chain-of-Thought** (Wei et al., 2022: induzir passos intermediários de raciocínio, geralmente com exemplos); **Zero-shot CoT** (Kojima et al., 2022: acrescentar "Let's think step by step", sem exemplos); Auto-CoT, self-consistency, Tree of Thoughts, ReAct, prompt chaining.
- **RAG** (Lewis et al., 2020): combina memória **paramétrica** (pesos do modelo seq2seq) e **não paramétrica** (índice vetorial denso, acessado por um recuperador neural). Fluxo: dividir documentos em *chunks* → gerar **embeddings** → armazenar em **banco vetorial** → na pergunta, buscar por **similaridade semântica** os trechos relevantes → injetar no prompt → LLM gera a resposta fundamentada. Não re-treina o modelo.
- **Fine-tuning** (ajusta pesos; caro, conhecimento "congelado") × **RAG** (conhecimento externo atualizável, citável).
- **Assistants API (OpenAI)** — termos: **Assistant** = configuração reunindo modelo, instruções e ferramentas; **Thread** = coleção de mensagens no servidor (só armazena mensagens); **Message**; **Run** = execução de um assistant sobre uma thread. API encerrada em 26/08/2026, substituída por Responses API + Conversations + Prompts.
- **Agentes**: LLM + ferramentas (*function calling*) + memória + planejamento.

## O que a banca cobra

- **FGV TCE-SC 2026 Q76** — papel do banco vetorial no RAG: **armazenar representações matemáticas (embeddings) dos documentos para busca por similaridade semântica** → **A**.
- **FGV STN 2024 (Transf. Digital) Q10** — objetivo do RAG: **enriquecer o modelo com informações de bases externas no momento da geração**, elevando precisão → **E**.
- **FGV STN 2024 (Transf. Digital) Q11** — técnicas de prompt: F (zero-shot exige muitos exemplos), V (CoT decompõe o raciocínio), V (few-shot usa poucos exemplos), V (zero-shot CoT) → **E (F–V–V–V)**.
- **FGV TCE-GO 2024 Q94** — categorias amplas de modelos generativos: **Autocodificadores variacionais e Redes Adversariais** → **C**.
- **Cebraspe BCB 2024 Q59** — `temperature` regula a diversidade/criatividade das previsões → **Certo**.
- **Cebraspe BCB 2024 Q60** — "uma *thread* é a entidade configurável com modelo, instruções e ferramentas" → **Errado** (isso é o **Assistant**; thread é a conversa/sequência de mensagens).

## Pegadinhas

- Zero-shot = **nenhum** exemplo; few-shot = **poucos** exemplos no próprio prompt, sem treino.
- RAG **não** treina nem reduz dados de treino; recupera contexto em tempo de inferência.
- Banco vetorial não gera texto nem guarda o modelo; guarda embeddings para busca semântica.
- Temperatura alta ≠ "mais preciso"; temperatura 0 tende ao determinismo.
- Assistant (configuração) ≠ Thread (conversa) ≠ Run (execução).
