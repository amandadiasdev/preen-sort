# Plano de Ação: Trabalho Prático 1

## 1. Entender os algoritmos clássicos de ordenação

Estudar de forma geral os algoritmos clássicos de ordenação (Bubble Sort, Selection Sort, Insertion Sort, Merge Sort e Quick Sort). O objetivo é ter a intuição de como eles funcionam. Para tanto, preciso de um HTML extremamente interativo e dinâmico, sem muito texto denso e com didática extrema (como se fosse explicar para uma criança de 5 anos), que me permita brincar com os algoritmos, ver como eles funcionam e entender a base deles.

## 2. Montar os cenários representativos de teste

Após entender a base dos algoritmos clássicos de ordenção, quero montar um sandbox de testes que me permita brincar com cenários representativos.

A ideia é eu conseguir, neste sandbox:
1. Utilizar cenários representativos predefinidos.
2. Criar cenários conforme eu queira (quais itens, e em qual ordem inicial eles estão).
3. Salvar os cenários que eu criar para poder reutilizá-los depois.
4. Ordenar manualmente os cenários predefinidos ou criados, vendo de forma interativa e dinâmica todos passos (operações) realizadas até a ordenação final.
5. Comparar, preferencialmente de forma interativa e dinâmica (lado a lado), a ordenação manual com a ordenação automática dos algoritmos clássicos, vendo o número de operações realizadas e entendendo o porquê da diferença.

Abaixo há uma lista de cenários representativos que quero testar, mas posso criar outros conforme eu queira.

### 2.1 Casos "estranhos" e vetores aleatórios

1. Vetor vazio;
2. Vetor com um elemento;
3. Vetor já ordenado;
4. Vetor com elementos repetidos;
5. Vetor com elementos em ordem inversa;
6. Vetor com elementos aleatórios.

A ideia é focar em cenários com poucos elementos, para que eu consiga acompanhar manualmente todos os passos da ordenação. Penso que um bom número de elementos para acompanhar manualmente seja `n = 10`. Mas, seria bom se eu conseguisse ajustar o tamanho do vetor nos casos que fazem sentido.

## 3. Extrair lógica de ordenação dos meus algoritmos customizados

Conforme eu for implementando lógicas customizadas no sandbox e testando elas, pode ser que eu me depare com lógicas de ordenação que eu queira extrair para transformá-las em algoritmos de ordenação customizados.

A ideia é que o sandboxconsiga me permitir extrair a lógica de ordenação que eu implementei para que eu use tal informação para criar um algoritmo de ordenação customizado, que eu possa testar e comparar com os algoritmos clássicos em um ambiente externo que já possuo.
