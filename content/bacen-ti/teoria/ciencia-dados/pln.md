---
status: revisado
fontes:
  - scikit-learn — Text feature extraction (Bag of Words, tf-idf, n-grams) | https://scikit-learn.org/stable/modules/feature_extraction.html
  - Natural language processing (Wikipedia) | https://en.wikipedia.org/wiki/Natural_language_processing
---
## Resumo

Processamento de Linguagem Natural (PLN) = fazer computadores processarem e "compreenderem" linguagem humana. Evoluiu de abordagens **simbólicas** (regras) para **estatísticas** (ML sobre corpora) e **neurais** (embeddings, Transformers, LLMs). Representações clássicas: **Bag of Words** e **TF-IDF**.

## Conceitos

- **Paradigmas/abordagens**: **simbólico** (regras escritas à mão, dicionários; ex.: ELIZA, SHRDLU; ~1950–início dos 1990), **estatístico** (aprendizado sobre grandes corpora; fim dos 1980–1990), **neural** (redes neurais e *word embeddings* desde ~2015, reduzindo engenharia manual de atributos). Abordagens híbridas combinam simbólico e neural.
- **Pré-processamento**: tokenização, normalização (minúsculas, acentos), remoção de *stopwords*, **stemming** (corta sufixos, raiz pode não ser palavra) × **lematização** (forma canônica do dicionário).
- **Análise**: POS *tagging* (classes gramaticais), análise sintática (*parsing*), **NER** (entidades nomeadas), desambiguação de sentido, análise de sentimento, sumarização, tradução, QA.
- **Bag of Words (BoW)**: tokenização + contagem (+ normalização); o documento vira vetor de frequências **ignorando completamente a posição relativa/ordem das palavras**. **n-gramas** (bigramas etc.) recuperam um pouco da ordem local.
- **TF-IDF**: tf(t,d) × idf(t) — pondera termos frequentes no documento mas raros no corpus.
- **Embeddings**: vetores densos que capturam semântica (Word2Vec, GloVe, FastText); **contextuais** com Transformers (BERT, GPT), em que o vetor de uma palavra depende do contexto.
- Modelos de linguagem: n-gramas → RNN/LSTM → Transformer (atenção) → LLMs.

## O que a banca cobra

- **FGV TCE-GO 2024 Q92** — paradigmas de PLN: **Neural e Simbólico** → **A** ("sentimental" e "regressivo" são distratores; sentimento é tarefa, não paradigma).
- **Cebraspe BCB 2024 Q51** — "BoW transforma texto em vetor considerando a frequência **e a ordem ou contexto** das palavras" → **Errado** (BoW considera só frequência/ocorrência, ignora ordem).

## Pegadinhas

- BoW **não** preserva ordem nem contexto; embeddings contextuais sim.
- Stemming ≠ lematização.
- Análise de sentimento é **tarefa**, não paradigma.
- TF-IDF dá peso **baixo** a termos que aparecem em quase todos os documentos.
