/**
 * Regras de preço do SuplementAI.
 *
 * Funções puras, sem dependência de React ou de dados. Toda exibição de
 * dinheiro e todo cálculo de custo por dose passam por aqui.
 */

/** Formata centavos como moeda brasileira. Ex.: 5490 -> "R$ 54,90". */
export function formatBRL(cents: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(cents / 100);
}

/**
 * Custo por dose, em centavos.
 *
 * custoPorDose = priceInCents / totalServings
 */
export function calculateCostPerDose(
  priceInCents: number,
  totalServings: number,
): number {
  if (totalServings <= 0) {
    return 0;
  }
  return priceInCents / totalServings;
}

/** Formata o custo por dose com duas casas. Ex.: 54.9 -> "R$ 0,55". */
export function formatCostPerDose(costPerDoseInCents: number): string {
  return formatBRL(costPerDoseInCents);
}
