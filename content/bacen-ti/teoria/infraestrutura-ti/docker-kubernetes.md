---
status: revisado
fontes:
  - Kubernetes Components | https://kubernetes.io/docs/concepts/overview/components/
  - Objects In Kubernetes | https://kubernetes.io/docs/concepts/overview/working-with-objects/
  - Liveness, Readiness, and Startup Probes | https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/
  - Resource Management for Pods and Containers | https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/
  - Horizontal Pod Autoscaling | https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/
  - Dockershim FAQ (Kubernetes blog) | https://kubernetes.io/blog/2022/02/17/dockershim-faq/
  - Docker - Storage | https://docs.docker.com/engine/storage/
---
## Resumo

**Docker** empacota aplicações em **contêineres** (processos isolados que compartilham o kernel do host, usando *namespaces* e *cgroups* do Linux) a partir de **imagens** em camadas somente leitura. **Kubernetes (K8s)** orquestra contêineres em um *cluster*: agenda, escala, reinicia e expõe aplicações de forma declarativa (você descreve o estado desejado em YAML e os controladores convergem o estado real).

## Conceitos

- **Docker – imagem × contêiner**: imagem = modelo imutável em camadas (construída por `Dockerfile`, `docker build`); contêiner = instância em execução da imagem + uma **camada gravável** própria.
- **Armazenamento Docker**: dados gravados na camada do contêiner **não persistem** quando o contêiner é destruído e são difíceis de extrair por outro processo. A camada gravável depende de um *storage driver* (union filesystem), com desempenho inferior ao de volumes, que gravam direto no host.
  - **Volumes**: gerenciados pelo Docker (`docker volume create`), persistem após remoção do contêiner — opção recomendada.
  - **Bind mounts**: montam um caminho do host no contêiner.
  - **tmpfs**: em memória do host; **não persiste** (perdido ao parar/reiniciar o contêiner).
- **Comandos Docker**: `docker run`, `ps`, `images`, `pull`, `push`, `build`, `exec`, `logs`, `stop`, `rm`, `rmi`; Docker Compose para aplicações multicontêiner.
- **Kubernetes – plano de controle (control plane)**:
  - **kube-apiserver**: expõe a API HTTP; ponto de entrada de todas as operações.
  - **etcd**: armazenamento chave-valor consistente e altamente disponível de todo o estado do cluster.
  - **kube-scheduler**: observa Pods **ainda não atribuídos a um nó** e escolhe um nó adequado.
  - **kube-controller-manager**: executa os controladores (Deployment, ReplicaSet, Node etc.); cada controlador rastreia pelo menos um tipo de recurso.
  - **cloud-controller-manager** (opcional): integração com o provedor de nuvem.
- **Kubernetes – nós (workers)**:
  - **kubelet**: agente em cada nó; garante que os contêineres dos Pods estejam rodando.
  - **kube-proxy** (opcional): mantém regras de rede no nó para implementar *Services*.
  - **Container runtime**: compatível com **CRI** (containerd, CRI-O). O *dockershim* foi **removido no K8s 1.24**; imagens construídas com Docker (padrão OCI) continuam funcionando.
- **Objetos**: "entidades persistentes" que representam o estado do cluster (registro de intenção). Principais: **Pod** (menor unidade implantável, 1+ contêineres que compartilham rede/armazenamento), **ReplicaSet**, **Deployment** (réplicas + *rolling update*/rollback), **StatefulSet**, **DaemonSet** (um Pod por nó), **Job/CronJob**, **Service** (ClusterIP, NodePort, LoadBalancer — endereço estável e balanceamento para Pods selecionados por *labels*), **Ingress**, **ConfigMap**, **Secret**, **PersistentVolume/PVC**, **Namespace** (isola grupos de recursos **dentro de um mesmo cluster**).
- **Manifesto**: `apiVersion`, `kind`, `metadata` (nome, labels), `spec` (estado desejado). `kubectl apply -f arquivo.yaml`, `kubectl get pods --all-namespaces`, `kubectl describe`, `kubectl logs`, `kubectl delete`.
- **Recursos (requests/limits)**: definidos **por contêiner** (`spec.containers[].resources`); o pedido efetivo do Pod é, em geral, a **soma** dos contêineres (com regras para init containers). CPU em milicores (`500m` = 0,5 core); memória em bytes (`128Mi`).
- **Probes** (executadas pelo kubelet):
  - **Liveness**: falhou → kubelet **reinicia** o contêiner.
  - **Readiness**: falhou → Pod **removido dos endpoints** dos Services (não recebe tráfego); **não reinicia**.
  - **Startup**: para apps de inicialização lenta; enquanto não passa, liveness/readiness não rodam.
- **Escalonamento automático**: **HPA** (Horizontal Pod Autoscaler) ajusta o nº de réplicas por métricas (CPU, memória, customizadas) — é um controlador, **não** o kube-scheduler. VPA ajusta recursos dos Pods; Cluster Autoscaler ajusta nº de nós.

## O que a banca cobra

- **FGV – STN 2024 (Auditor TI, Operação de Infraestrutura), Q68**: componente do plano de controle que observa Pods recém-criados sem nó e escolhe um nó → **kube-scheduler** (gabarito D).
- **FGV – SEF-MG 2023 (Auditor TI), Q34** (assinale a incorreta sobre armazenamento Docker): a alternativa D diz que as três opções (volumes, bind, tmpfs) persistem os arquivos após parar o contêiner — **tmpfs não persiste**. Questão **anulada** (justificativa oficial não registrada na base); o ponto cobrado é a persistência de volumes/bind × tmpfs.
- **FGV – SEF-MG 2023, Q35** (incorreta sobre Kubernetes): a alternativa C troca **namespaces** por "contexts" (context é configuração do `kubectl`, não isolamento de recursos) → gabarito **C**.
- **FGV – SEF-MG 2023, Q36** (manifesto de Pod, incorreta): a alternativa E afirma que recursos são solicitados por Pod e que vale o maior valor — **falso** (são por contêiner, e o Pod soma). Questão **anulada** (justificativa oficial não registrada na base).
- **FGV – TCE-SC 2026 (Auditor TI), Q72**: HPA cria réplicas, mas tráfego vai para Pods ainda inicializando → ajustar **Readiness Probe** (C).
- **Cebraspe – BCB 2024 (Analista TI)** (referência do órgão): YAML com `kind: Service` **não** cria Deployment (E); kube-scheduler **não** escala Pods — isso é HPA (E); K8s opera sem Docker, com CRI-O e containerd (C).

## Pegadinhas

- **kube-scheduler** só decide **em qual nó** o Pod roda; quem escala réplicas é HPA/controladores; quem roda o Pod é o **kubelet**.
- **kube-proxy** ≠ Ingress: kube-proxy implementa Services no nó.
- **Namespace** isola recursos no cluster; **context** (kubeconfig) só seleciona cluster/usuário/namespace no cliente.
- **Readiness** controla tráfego; **liveness** controla reinício.
- `kind: Service` com `type: LoadBalancer` expõe Pods; não cria Pods nem Deployments.
- tmpfs não persiste; volume é o mecanismo preferido de persistência.
- "Kubernetes deixou de suportar Docker" é impreciso: deixou de usar o Docker Engine como runtime via dockershim; imagens Docker continuam válidas.
