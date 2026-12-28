"""
TEMPLATE PARA O ALUNO — TRABALHO PRÁTICO 1 (TP1)
Disciplina: Análise e Projetos de Algoritmos (APA)

Instruções:
1. Implemente seu método de ordenação autoral na função `my_authorial_sort`.
2. O retorno deve ser obrigatoriamente a tupla: (lista_ordenada, total_comparacoes, total_movimentacoes).
3. Execute este arquivo diretamente para rodar a suíte de testes de corretude e o benchmark rápido.
"""

from typing import Any, List, Tuple
import unittest


def my_authorial_sort(arr: List[Any]) -> Tuple[List[Any], int, int]:
    """
    IMPLEMENTE AQUI SEU ALGORITMO AUTORAL.

    Parâmetros:
        arr (List[Any]): Lista de entrada a ser ordenada.

    Retorno:
        Tuple[List[Any], int, int]:
            - Lista ordenada
            - Total de comparações realizadas
            - Total de movimentações/trocas realizadas
    """
    # =========================================================================
    # ORDENAÇÃO POR PREEN SORT
    #
    # Ideia: percorrer os pares vizinhos (k, k+1) a partir das duas pontas do
    # vetor, caminhando para o centro. Um par que está em ordem é marcado como
    # "garantido". Quando um par é trocado, a troca só pode ter estragado os
    # dois pares vizinhos (k-1 e k+1); se algum deles estava garantido, perde a
    # garantia e é reconferido imediatamente (cascata). Pares que nunca foram
    # conferidos ficam para a varredura principal, evitando comparações
    # repetidas. Ao final, os n-1 pares vizinhos estão garantidos, o que
    # equivale a vetor ordenado.
    #
    # Custos: comparar = 1 comparação; trocar vizinhos = 2 movimentações.
    # A cascata é iterativa (pilha) para não depender do limite de recursão.
    # =========================================================================
    a = list(arr)
    n = len(a)
    comps = 0
    moves = 0

    garantido = [False] * max(0, n - 1)  # garantido[k] <=> a[k] <= a[k+1] confirmado

    def verifica(k: int) -> None:
        """Confere o par (k, k+1) e repara, em cascata, o que uma troca estragar."""
        nonlocal comps, moves
        pilha = [k]
        while pilha:
            k = pilha.pop()
            if k < 0 or k + 1 > n - 1:
                continue
            comps += 1
            if a[k] > a[k + 1]:
                a[k], a[k + 1] = a[k + 1], a[k]
                moves += 2
                garantido[k] = True
                # Empilha o vizinho da direita antes, para tratar o da esquerda primeiro.
                for v in (k + 1, k - 1):
                    if 0 <= v < n - 1 and garantido[v]:
                        garantido[v] = False
                        pilha.append(v)
            else:
                garantido[k] = True

    esquerda, direita = 0, n - 2
    while esquerda <= direita:
        if not garantido[esquerda]:
            verifica(esquerda)
        if direita != esquerda and not garantido[direita]:
            verifica(direita)
        esquerda += 1
        direita -= 1

    return a, comps, moves


# =============================================================================
# SUÍTE DE TESTES AUTOMÁTICA DE VALIDAÇÃO
# =============================================================================
class TestStudentAuthorialSort(unittest.TestCase):
    def assert_sorted(self, original: List, result: List):
        self.assertEqual(len(result), len(original), "Tamanho divergente!")
        self.assertEqual(sorted(original), result, "A lista não foi ordenada corretamente!")

    def test_empty(self):
        res, _, _ = my_authorial_sort([])
        self.assert_sorted([], res)

    def test_single(self):
        res, _, _ = my_authorial_sort([99])
        self.assert_sorted([99], res)

    def test_sorted(self):
        data = list(range(100))
        res, _, _ = my_authorial_sort(data)
        self.assert_sorted(data, res)

    def test_reverse(self):
        data = list(range(100, 0, -1))
        res, _, _ = my_authorial_sort(data)
        self.assert_sorted(data, res)

    def test_identical(self):
        data = [5] * 50
        res, _, _ = my_authorial_sort(data)
        self.assert_sorted(data, res)

    def test_random(self):
        import random

        random.seed(42)
        data = [random.randint(-1000, 1000) for _ in range(200)]
        res, _, _ = my_authorial_sort(data)
        self.assert_sorted(data, res)


if __name__ == "__main__":
    print("🧪 Executando testes unitários no seu algoritmo autoral...")
    unittest.main(verbosity=2)
