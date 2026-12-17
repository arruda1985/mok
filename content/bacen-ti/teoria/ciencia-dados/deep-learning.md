---
status: revisado
fontes:
  - Keras — Getting started | https://keras.io/getting_started/
  - Keras 3 — Multi-backend | https://keras.io/keras_3/
  - TensorFlow — Introduction to Tensors | https://www.tensorflow.org/guide/tensor
  - NumPy — Broadcasting | https://numpy.org/doc/stable/user/basics.broadcasting.html
  - Understanding LSTM Networks (C. Olah) | https://colah.github.io/posts/2015-08-Understanding-LSTMs/
---
## Resumo

Deep learning = redes neurais com muitas camadas que aprendem representações diretamente dos dados (menos engenharia manual de atributos), treinadas por **retropropagação** + **descida do gradiente**. Arquiteturas cobradas: **CNN** (visão), **RNN/LSTM/GRU** (sequências), Transformers, autoencoders/GANs. Ferramentas: TensorFlow, PyTorch, **Keras**; estrutura de dados central: **tensor**.

## Conceitos

- **Neurônio/MLP**: soma ponderada + função de ativação (ReLU, sigmoide, tanh, softmax). *Perceptron multicamadas* (MLP) = rede densa *feedforward*.
- **Treino**: função de perda → **retropropagação** calcula gradientes → **descida do gradiente** (SGD, Adam) atualiza pesos; épocas, *batch*, taxa de aprendizado. Regularização: *dropout*, *weight decay*, *early stopping*, *batch normalization*.
- **Desvanecimento/explosão do gradiente**: em redes profundas e RNNs, gradientes encolhem/explodem ao propagar por muitas camadas/passos.
- **CNN**: convoluções + *pooling*; visão computacional (classificação, detecção). **AlexNet** (2012) popularizou.
- **RNN**: processa sequências passando estado oculto; sofre com dependências longas. **LSTM** (Hochreiter & Schmidhuber): **estado da célula** + portões de **esquecimento**, **entrada** e **saída**, mantém informação por longos períodos — é uma rede **recorrente**, não convolucional. **GRU** (Cho et al., 2014): variante mais simples (portão de atualização).
- **Transformer**: atenção (self-attention), base dos LLMs. **Autoencoders/VAE**, **GANs** (gerador × discriminador) — modelos generativos.
- **Visão computacional — tarefas**: classificação, **detecção de objetos** (caixas + classes), segmentação, **estimativa de pose** (localiza articulações/pontos-chave do corpo e sua configuração), reconhecimento de atividade, SfM (estrutura 3D a partir de movimento), SLAM (mapeamento + localização simultâneos, robótica).
- **Tensor**: array multidimensional de tipo uniforme (`dtype`), com *rank* (nº de eixos), *shape*, *size*. No TensorFlow tensores são imutáveis; `reshape` é barato pois aponta para os mesmos dados (layout *row-major*). Implementações mantêm metadados (forma, *strides*) + ponteiro para um buffer contíguo, permitindo **views** que compartilham dados.
- **Broadcasting** (NumPy/TF/PyTorch): ao operar arrays de formas diferentes, o menor é "esticado" automaticamente; dimensões compatíveis quando **iguais ou uma delas é 1** (comparando da direita para a esquerda). Em geral não materializa a cópia expandida.
- **Keras**: API de alto nível em Python; estruturas centrais **camadas (layers)** e **modelos (models)**; APIs Sequential, Funcional e *subclassing*; foi a API de alto nível oficial do TensorFlow (`tf.keras`); **Keras 3** é multi-backend (JAX, TensorFlow, PyTorch) e um modelo Keras pode ser instanciado como `torch.nn.Module`. Não é restrito a arquiteturas específicas.

## O que a banca cobra

- **FGV STN 2024 (Transf. Digital) Q9** — rede projetada para superar desvanecimento do gradiente em sequências longas, com células de memória → **LSTM** → **B**.
- **FGV STN 2024 (Transf. Digital) Q12** — reabilitação física, identificar posições e partes do corpo, postura → **Estimativa de Pose** → **A**.
- **FGV TCE-GO 2024 Q93** — Keras, marcar a **incorreta**: "é **restrito** a arquiteturas específicas de redes neurais" → **D**. (Corretas: layers/models; API de alto nível do TF; tensores; modelo Keras como módulo PyTorch.)
- **FGV SEFAZ-MG 2023 Q15** — tensores, marcar a incorreta. A incorreta é a que chama a operação automática de compatibilização de dimensões de "**replicação**" (o nome é **broadcasting**) → **E**.
- **Cebraspe BCB 2024 Q53** (**anulada**) — DL como subconjunto de ML que elimina parte do pré-processamento; anulada pela expressão "descente de gradiente".
- **Cebraspe BCB 2024 Q61** (**anulada**) — "LSTM é um tipo de rede neural convolucional" (erro de grafia "convulacional"); conceitualmente LSTM é **recorrente**.

## Pegadinhas

- LSTM/GRU = **recorrentes**; CNN = convolucional; SVM nem é rede neural.
- RNN "pura" sofre com o desvanecimento; LSTM foi criada para mitigá-lo.
- Detecção de objetos ≠ estimativa de pose ≠ reconhecimento de atividade.
- Broadcasting ≠ "replicação"/"expansão" (nomes inventados em distratores).
- Keras não é só TensorFlow desde a versão 3 (JAX e PyTorch).
