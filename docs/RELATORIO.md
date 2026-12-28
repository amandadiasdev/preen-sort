# Relatório: Preen Sort em experimentos de larga escala

Data: 07/09/2026. Semente: `tp1-2026`. Cenários por distribuição: 500. Duas faixas de tamanho: n entre 7 e 12 e n entre 20 e 40. Nove distribuições. Total: 9000 vetores, cada um ordenado pelos seis algoritmos. Custo: comparar = 1, trocar = 2, mover = distância + 2.

Reprodução: `node rodar-experimentos.js` na pasta `experimentos/`. O script extrai os algoritmos do próprio HTML, então usa exatamente o código da aba 4. Arquivos gerados por distribuição: `resumo-*.json` (estatísticas e vetores), `cenarios-*.csv` (uma linha por cenário) e `logs-amostra-*.json` (passo a passo dos 20 primeiros cenários). `_geral.json` consolida tudo.

## 1. Resultado em uma frase

**Preen Sort é o melhor algoritmo quando o vetor está quase em ordem e o pior quando está muito desordenado.** A fronteira é o número de inversões (pares fora de ordem): ele vence com poucas inversões e perde quando as inversões passam de aproximadamente o tamanho do vetor.

## 2. Posição do algoritmo por distribuição

Posição no ranking de custo médio, entre 6 algoritmos.

| Distribuição   | n 7–12: posição | custo médio | 1º lugar       | n 20–40: posição | custo médio | 1º lugar      |
| -------------- | --------------- | ----------- | -------------- | ---------------- | ----------- | ------------- |
| Quase ordenado | **1º**          | 11,7        | Preen Sort         | **1º**           | 41,1        | Preen Sort        |
| Menor no fim   | **1º**          | 37,1        | Preen Sort         | **1º**           | 129,5       | Preen Sort        |
| Já ordenado    | 1º (empate)     | 8,5         | Bubble/Preen Sort  | 1º (empate)      | 29,0        | Bubble/Preen Sort |
| Todos iguais   | 1º (empate)     | 8,5         | Bubble/Preen Sort  | 1º (empate)      | 29,0        | Bubble/Preen Sort |
| Repetidos      | 4º              | 61,6        | Merge 52,0     | 5º               | 821,7       | Merge 261,5   |
| Serrote        | 4º              | 54,6        | Insertion 50,7 | 5º               | 615,3       | Merge 251,3   |
| Órgão de tubos | 4º              | 76,1        | Merge 51,0     | 5º               | 880,8       | Merge 238,6   |
| Aleatório      | **6º**          | 78,6        | Merge 52,8     | **6º**           | 889,2       | Merge 262,7   |
| Ordem inversa  | **6º**          | 159,6       | Merge 49,2     | **6º**           | 1789,6      | Quick 216,9   |

Nos casos "já ordenado" e "todos iguais" o algoritmo faz exatamente n-1 comparações e zero movimentações, que é o mínimo possível para provar que um vetor está ordenado. Bubble Sort faz o mesmo.

## 3. Onde ele é bom, e por quê

**Quase ordenado (500 vitórias em 500, nas duas faixas).** Com poucas inversões, o algoritmo faz as n-1 comparações da varredura e mais um punhado de reconferências. No n de 20 a 40 gastou 33 comparações contra 63 do Bubble e 95 de custo do Insertion. O Bubble perde porque precisa de uma passada inteira extra para descobrir que terminou. O Insertion perde porque a regra "mover = distância + 2" cobra caro mesmo quando a carta anda pouco.

**Menor no fim (500 vitórias em 500).** É o caso que destrói o Bubble: uma carta fora do lugar obriga n-1 passadas. Preen Sort trata a carta como uma cascata única, que a leva até o início pagando 1 comparação e 1 troca por casa. Comparações: 71 contra 455 do Bubble no n de 20 a 40.

**Regra geral observada nos cenários aleatórios de n 7 a 12:** o algoritmo venceu em 46 cenários, todos com no máximo 14 inversões, média de 7. Perdeu em 454, com média de 21 inversões. Em "repetidos" e "serrote" o padrão é o mesmo: vitórias com até 9 a 14 inversões. Como n vai de 7 a 12, a fronteira fica perto de "inversões menores ou iguais a n".

## 4. Onde ele é ruim, e por quê

**Movimentações são fixas.** Todo método que só troca vizinhos gasta exatamente 2 movimentações por inversão. Preen Sort e Bubble empatam nessa coluna em todos os 9000 cenários. Selection Sort gasta no máximo 2(n-1), e Merge Sort gasta cerca de 2n·log₂n. Com muitas inversões, isso decide o placar antes das comparações. No aleatório de n 20 a 40, Preen Sort gastou 444 movimentações contra 55 do Selection.

**Metade das comparações da cascata é desperdiçada.** Esta é a descoberta da análise dos logs. Contei a origem de cada comparação do Preen Sort nas amostras de 20 cenários:

| Distribuição (n 20–40) | comparações | na varredura | na cascata | cascata sem troca |
| ---------------------- | ----------- | ------------ | ---------- | ----------------- |
| Aleatório              | 9343        | 592          | 8751       | 4579 (52%)        |
| Ordem inversa          | 18462       | 592          | 17870      | 8935 (50%)        |
| Serrote                | 6611        | 592          | 6019       | 3151 (52%)        |
| Quase ordenado         | 683         | 592          | 91         | 89 (98%)          |

A causa é a regra "após trocar, reconfira os dois vizinhos". Quando um elemento desce pela região já garantida (por exemplo, o 3 descendo por 5, 6, 15, 18), a cada passo a regra reconfere também o par que ficou atrás dele. Esse par é formado por dois elementos que já eram vizinhos garantidos antes, então a comparação sempre responde "ok". Em ordem inversa isso dobra o custo: Preen Sort faz 880 comparações contra 455 do Bubble, com as mesmas 909 movimentações. Resultado: último lugar, 1790 de custo contra 217 do Quick Sort.

**Perde do Insertion Sort mesmo sendo parecido com ele.** Os dois inserem cada elemento na região ordenada. No aleatório de n 20 a 40, Insertion custou 529 e Preen Sort 889. A diferença vem das comparações desperdiçadas (Insertion não reconfere o par de trás) e do fato de que Insertion move a carta uma vez só (distância + 2) em vez de pagar 2 por casa.

## 5. Proposta: cortar a reconferência do par de trás

Testei uma variante que mantém a ideia original (duas pontas, memória de pares garantidos, cascata) mas trata a cascata como uma inserção: o elemento menor desce pela região da esquerda e o maior sobe pela região da direita, sem reconferir o par que fica atrás. Só o par original da troca é reconferido, e apenas se o maior subiu ao menos uma casa, porque nesse momento os dois vizinhos podem ter vindo de regiões diferentes.

Correção verificada em 300.000 vetores aleatórios (n de 0 a 13, com repetidos): todos ordenados com os n-1 pares garantidos ao final. Os dois cenários manuais deram 7 comparações no quase ordenado (igual) e 16 no interessante 01 (contra 19).

| Distribuição (n 20–40) | comp. atual | comp. variante | comp. Bubble | custo variante | custo Insertion |
| ---------------------- | ----------- | -------------- | ------------ | -------------- | --------------- |
| Aleatório              | 444,8       | 269,5          | 438,8        | 713,8          | 528,8           |
| Ordem inversa          | 880,3       | 494,9          | 454,7        | 1404,3         | 967,4           |
| Serrote                | 315,4       | 192,6          | 417,6        | 492,4          | 387,0           |
| Menor no fim           | 71,4        | 57,1           | 454,7        | 115,2          | 144,2           |
| Quase ordenado         | 33,1        | 33,0           | 63,3         | 41,0           | 95,0            |

A variante corta cerca de 40% das comparações nos casos desordenados e não piora nenhum caso. Ainda assim ela continua perdendo do Merge, Selection e Insertion em vetores muito desordenados, porque a coluna de movimentações não muda. Em n de 7 a 12 aleatório, as vitórias subiram de 46 para 91 em 500. Os números completos estão em `_variante-insercao.json`. A variante não está implementada no HTML; é uma proposta para a próxima iteração.

## 6. O que levar para o relatório do TP

- O algoritmo é uma ordenação por trocas de vizinhos com varredura pelas duas pontas e reparo local com memória. Sua complexidade é O(n) no melhor caso (n-1 comparações, 0 movimentações) e O(n²) no pior, como Bubble e Insertion.
- Ele domina os cenários "quase ordenado" e "uma carta fora do lugar", que são o caso típico de dados reais que chegam quase em ordem. Nesses casos vence os cinco clássicos em 100% dos 2000 cenários testados.
- Ele perde em vetores muito desordenados por dois motivos separados: as movimentações, que são iguais às do Bubble e não podem ser reduzidas sem trocar elementos distantes, e as comparações desperdiçadas da cascata, que a variante da seção 5 corrige.
- Resultado negativo honesto: no cenário aleatório, que é o caso médio, ele foi o último colocado nas duas faixas de tamanho.
