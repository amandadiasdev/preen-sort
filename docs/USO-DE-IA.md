# Uso de IA neste trabalho

A IA foi usada como ferramenta de construção, não como fonte das ideias. O caminho foi sempre o mesmo: eu decido o que quero entender, escrevo o pedido, a IA constrói o material, e eu testo o material na mão.

```text
plano escrito por mim
  └─> IA constrói o material (HTML interativo)
       └─> eu uso o material e ordeno na mão
            └─> descoberta minha: o padrão vira algoritmo
                 └─> IA mede em larga escala e tabula
                      └─> eu leio os números e decido o que entra no relatório
```

## Passo 0. O plano veio antes de tudo

Antes de pedir qualquer coisa para a IA, escrevi [o documento de planejamento](%5BPlanejamento%5D%20Trabalho%20Pr%C3%A1tico%201.md), dividindo o trabalho em três fases:

1. Entender a intuição dos cinco algoritmos clássicos.
2. Montar um sandbox para brincar com cenários representativos e ordenar à mão.
3. Extrair um algoritmo autoral daquilo que eu descobrisse brincando no sandbox.

O plano também fixava o formato do material: interativo e dinâmico, sem texto denso, com didática de quem explica para uma criança de 5 anos. Esse documento é o pedido original, e ele está versionado aqui para que dê para conferir o que foi meu e o que foi construção.

## Passo 1. Fase 1, entender os clássicos

Passei a seção 1 do plano para a IA, que gerou o `[Estudo] fase1-algoritmos-classicos.html`: uma página onde os cinco clássicos rodam passo a passo, com controle de velocidade e destaque das comparações e trocas. O objetivo aqui não era código, era intuição.

## Passo 2. Fase 2, o sandbox de cenários

A seção 2 do plano listava cinco requisitos numerados (usar cenários prontos, criar cenários novos, salvar cenários, ordenar manualmente vendo cada passo, e comparar a minha ordenação com a dos clássicos lado a lado). A IA implementou esses requisitos no `[Experimentos] fase2-sandbox-cenarios.html`.

**Aqui a parte manual foi minha.** Criei cenários, ordenei na mão e comparei o número de operações da minha ordenação com o dos clássicos. Os registros dessas sessões estão em `tp1-cenarios.json` e `tp1-log-manual-*.json`.

## Passo 3. A ideia do algoritmo saiu da mão, não da IA

Ordenando manualmente, apareceu um padrão no jeito que eu resolvia os vetores: varrer pelas duas pontas ao mesmo tempo e guardar memória dos pares que já estavam garantidos, para não reconferir o que já tinha sido resolvido. Esse padrão virou o **Preen Sort**. A IA não propôs o algoritmo. Ela transformou em código o que eu já estava fazendo à mão, exatamente como a seção 3 do plano previa.

## Passo 4. Fase 3, medir em larga escala

Com o algoritmo escrito, a IA montou o `experimentos/rodar-experimentos.js`, que gera 9000 vetores (9 distribuições, 2 faixas de tamanho, 500 cenários cada, semente fixa `tp1-2026`) e ordena todos pelos seis algoritmos.

Um detalhe importante de honestidade: **o script extrai os algoritmos de dentro do próprio HTML da fase 2**, em vez de ter uma segunda cópia do código. Assim o que é medido é exatamente o mesmo código que eu testei à mão, e não uma versão parecida.

A análise virou o [`docs/RELATORIO.md`](RELATORIO.md), e o `[Experimentos] fase3-relatorio-experimentos.html` é a versão visual dela.

## Passo 5. Os PDFs

Os arquivos `[Fonte] *.html` são as fontes escritas para leitura, e os `[Estudo] *.pdf` são a impressão desses HTMLs. Foi a IA que escreveu os HTMLs de fonte, a partir do conteúdo que já tinha sido validado nas fases anteriores.

## O que a IA não decidiu

O plano, os requisitos de cada fase, a ideia do algoritmo e quais resultados entram no relatório. O resultado negativo continua lá: no cenário aleatório, que é o caso médio, o Preen Sort ficou em último entre seis algoritmos. Ele foi mantido no relatório em vez de escondido, porque o objetivo do trabalho é entender o algoritmo, não vender ele.
