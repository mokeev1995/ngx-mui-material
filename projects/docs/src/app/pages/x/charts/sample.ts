import { t } from '../../../i18n/i18n';

/** Shared data of the chart demos. */
export const MONTHS = t({
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  ru: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн'],
});
export const SALES = [42, 55, 38, 61, 70, 66];
export const COSTS = [30, 41, 35, 44, 52, 49];
export const SALES_LABEL = t({ en: 'Sales', ru: 'Продажи' });
export const COSTS_LABEL = t({ en: 'Costs', ru: 'Расходы' });

/** Monthly figures as dataset rows (`dataKey` reads them). */
export const MONTHLY = MONTHS.map((month, index) => ({
  month,
  sales: SALES[index] ?? 0,
  costs: COSTS[index] ?? 0,
}));

/** Pseudo-random but stable numbers: previews and e2e tests see the same chart every time. */
export function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

/** `count` points scattered around a line, stable for a seed. */
export function points(count: number, seed: number) {
  const random = seeded(seed);
  return Array.from({ length: count }, (_, id) => {
    const x = random() * 100;
    return { id, x, y: x * 0.6 + random() * 40 };
  });
}

/** New values for the animation demos. */
export function shuffle(values: readonly number[], random: () => number): number[] {
  return values.map(() => Math.round(20 + random() * 60));
}
