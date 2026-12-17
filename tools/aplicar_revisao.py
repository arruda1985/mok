#!/usr/bin/env python3
"""Correções da revisão de 12/12/2026 sobre questoes.json (idempotente). Roda depois dos montar_*.py."""
import glob, json, os, re

D = os.path.join(os.path.dirname(__file__), "..", "public/data/bacen-ti")
F = "fgv-sefmg-2023-auditor-ti-"
TD, OI = "fgv-stn-2024-auditor-ti-transformacao-digital-", "fgv-stn-2024-auditor-ti-operacao-infraestrutura-"
GO, SC = "fgv-tcego-2024-analista-ti-", "fgv-tcesc-2026-auditor-ti-"

# símbolos de marcador (área de uso privado) que a extração do PDF deixa no fim dos textos
PRIVADO = re.compile(r"[\ue000-\uf8ff]+")
# cabeçalho/rodapé da prova colado no fim de um texto
RODAPE = re.compile(r"\s*(e\s+(\s*)?Tipo\s+Branca\s*[–-]\s*Página\s*\d+|Auditor Fiscal da Receita Estadual \(Tecnologia da Informação\)|AUDITOR FISCAL DE CONTROLE EXTERNO).*$", re.S)
# comando grudado no último item: (ids, início do comando)
QUEBRAS = [
    ([TD+n for n in ("2","4","6","8","11","18","25","44","53")] + [OI+"30", OI+"35", GO+"73", GO+"79"], r"As (afirmativas|afirmações) são"),
    ([TD+"69", OI+"49"], r"Estão corretas as afirmativas"), ([TD+"22"], r"A relação correta"),
    ([OI+"39"], r"Em relação a essas alternativas"), ([F+"14"], r"Em relação ao código"), ([F+"23"], r"Para o caso descrito"),
]
# transcritos das páginas do PDF oficial (código achatado, imagem ou colunas intercaladas)
ENUNCIADOS = {
 TD+"63": """Com relação à técnica de clustering (agrupamento) em tarefas de Data Mining, analise a lista das notas de uma turma de alunos.

```
Aluno  Nota
A      4
B      2
C      10
D      8
E      7
F      5
G      1
H      4
```

À luz do emprego do algoritmo K-means, assinale a distribuição dos alunos, de acordo com suas notas, em quatro grupos, G0, G1, G2 e G3.""",
 GO+"71": """Roberto está desenvolvendo uma aplicação web usando React, e decidiu utilizar o Bootstrap para que a aplicação seja responsiva. Analise o trecho do código a seguir como parte da aplicação:

```
import React from 'react';
function App() {
  return (
    <div className="container">
      <h1 className="text-center mt-5">
              Bem-vindo ao Meu App</h1>
      <button className="btn btn-primary">
                      Clique Aqui</button>
    </div>
  );
}
export default App;
```

Marque a opção que aponta problemas para a implementação correta deste projeto.""",
 F+"36": """O código a seguir corresponde a um exemplo básico do manifesto de um pod.

```
apiVersion: v1
kind: Pod
metadata:
  name: nginx
spec:
  containers:
    - image: nginx:1.14.2
      name: nginx
      resources:
        requests:
          cpu: "500m"
          memory: "128Mi"
      ports:
        - containerPort: 80
          name: http
          protocol: TCP
```

Em relação aos manifestos, pods e sua execução, assinale a afirmativa incorreta.""",
 F+"42": """Visando a melhorar a segurança de suas aplicações, os responsáveis pela empresa XPTO decidiram contratar uma empresa para fazer a análise do código fonte.

A consultoria utilizou uma ferramenta que fez a análise automática do código fonte e indicou o seguinte código como vulnerável:

```
<?php
$db = new SQLite3('test.db');
$count = $db->querySingle('select count(*) from secrets where id = ' . $_GET['id']);
echo "O resultado é: ".$count;
```

Baseado no resultado, assinale a opção que mostra corretamente: o nome da categoria a que pertence a ferramenta e a categoria da vulnerabilidade.""",
 GO+"75": """Normalmente as LANs não operam de forma isolada. Elas são conectadas entre si ou à Internet. Para interligar LANs, ou segmentos de LANs, usamos dispositivos de conexão, que podem operar em diferentes camadas da arquitetura TCP/IP.

Relacione o dispositivo de conexão à respectiva camada na qual ele opera.

Dispositivos:
( ) Hub
( ) Roteador
( ) Switch
( ) Ponte

Camadas:
1. Física
2. Enlace
3. Rede

Assinale a opção que indica a relação correta na ordem apresentada.""",
}
COMENTARIOS = {
 TD+"65": "Atenção: o gabarito oficial é E (todas corretas), mas a afirmativa I é juridicamente errada: número de sapato não é dado pessoal sensível (LGPD, art. 5º, II). Tecnicamente a resposta seria D.",
 GO+"95": "Atenção: o gabarito oficial é inexigibilidade, mas o art. 74, §1º, da Lei 14.133/2021 veda a preferência por marca específica.",
 OI+"6": "O esperado seria backup completo, que não está entre as alternativas; o gabarito oficial é E (\"referencial\").",
}

def main():
    reclass = {}
    for f in glob.glob(os.path.join(D, "../../../fontes/revisao/*.json")):
        reclass.update(json.load(open(f)).get("reclassificar") or {})
    docs = {p: json.load(open(p)) for p in glob.glob(f"{D}/materias/*/questoes.json")}
    mover = []
    for path, d in docs.items():
        materia, fica = os.path.basename(os.path.dirname(path)), []
        for q in d["questoes"]:
            i = q["id"]
            q["enunciado"] = PRIVADO.sub("", ENUNCIADOS.get(i, q["enunciado"])).strip()
            for a in q["alternativas"] or []: a["texto"] = PRIVADO.sub("", a["texto"]).strip()
            if i.startswith("fgv-"):
                for a in q["alternativas"] or []: a["texto"] = RODAPE.sub("", a["texto"])
            if i == "bcb2024-ti-81":
                q["enunciado"] = q["enunciado"].split(" A área de tecnologia da informação e comunicação")[0]
            for ids, ini in QUEBRAS:
                if i in ids: q["enunciado"] = re.sub(rf"(?<=\S)[ \n]+(?={ini})", "\n\n", q["enunciado"])
            if i in COMENTARIOS: q["comentario"] = COMENTARIOS[i]
            r = reclass.get(i)
            if r:
                q["topicos"] = [{"id": r["topico"], "confianca": 0.95}]
                if r["topico"] == "puppet-ansible":  # sem teoria própria: mantém o tópico que tem, em primeiro
                    q["topicos"].insert(0, {"id": "iac-automacao", "confianca": 0.9})
                if r["materia"] != materia: mover.append((r["materia"], q)); continue
            fica.append(q)
        d["questoes"] = fica
    for m, q in mover:
        docs[f"{D}/materias/{m}/questoes.json"]["questoes"].append(q)
    for p, d in docs.items():
        json.dump(d, open(p, "w"), ensure_ascii=False, indent=1)
    print(f"revisão aplicada: {len(reclass)} reclassificações")

if __name__ == "__main__":
    main()
