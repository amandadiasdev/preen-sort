# Preen Sort

![Capa com o custo médio dos seis algoritmos no cenário quase ordenado](results/capa.png)

**Trabalho de disciplina** de Análise e Projeto de Algoritmos, na Unipampa, 4º semestre. Feito por Amanda Dias.

O Preen Sort é um algoritmo de ordenação que criei e comparei com cinco clássicos (Bubble, Selection, Insertion, Merge e Quick). Ele varre o vetor pelas duas pontas, troca vizinhos fora de ordem e guarda quais pares já estão garantidos, para conferir cada um só quando precisa.

O nome vem de _preening_, o gesto do pássaro que passa o bico na pena e reencaixa só os fios soltos.

![Preen Sort em um vetor já ordenado, com n-1 comparações e nenhuma troca](gif-animation.gif)

## Resultados

O experimento ordenou 9000 vetores de 9 distribuições. O algoritmo vence quando o vetor está quase em ordem e fica em último quando está muito desordenado.

| Cenário                     | Posição entre 6 algoritmos |
| --------------------------- | -------------------------- |
| Quase ordenado              | 1º                         |
| Menor elemento no fim       | 1º                         |
| Já ordenado ou todos iguais | 1º (empate com Bubble)     |
| Aleatório                   | 6º                         |
| Ordem inversa               | 6º                         |

A complexidade é **O(n)** no melhor caso, com n-1 comparações e nenhuma movimentação, e **O(n²)** no pior, igual a Bubble e Insertion.

![Comparações do Preen Sort e do Bubble Sort em cinco cenários](results/slide18-preen-contra-bubble.png)

A metodologia, os números completos e a proposta de melhoria estão no [relatório](docs/RELATORIO.md). Há também os [slides da apresentação](<docs/Preen Sort - Slides.pdf>).

## Como rodar

Testes em Python (com [uv](https://docs.astral.sh/uv/)) e em C++17:

```bash
cd codigo && make test_python && make test_cpp
```

Benchmarks nas duas linguagens:

```bash
cd codigo && make benchmark_python && make run_benchmark_cpp
```

Experimento completo, com Node.js:

```bash
cd experimentos && node rodar-experimentos.js
```

A semente é fixa, então os vetores são os mesmos a cada execução. Mais detalhes em [`codigo/README.md`](codigo/README.md).

## Estrutura

| Pasta                       | Conteúdo                                          |
| --------------------------- | ------------------------------------------------- |
| `codigo/py/`, `codigo/cpp/` | Algoritmos, testes e benchmarks                   |
| `experimentos/`             | Script do experimento e os dados gerados          |
| `docs/`                     | Relatório, slides e páginas interativas de estudo |
| `results/`                  | Gráficos                                          |

O Preen Sort em Python está em `codigo/py/student_template.py`. O framework de testes e benchmark e o algoritmo DPES (`authorial.py`), usado como referência, vieram da disciplina.

## Uso de IA

A ideia do algoritmo surgiu de vetores que ordenei à mão. A IA construiu o material interativo, escreveu código e rodou as medições. O processo está em [`docs/USO-DE-IA.md`](docs/USO-DE-IA.md).
