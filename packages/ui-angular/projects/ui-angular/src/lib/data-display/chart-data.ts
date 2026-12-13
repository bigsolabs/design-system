import type { BigsoChartPoint } from './series-chart.component';

export interface BigsoChartDatum extends BigsoChartPoint {
  readonly start?: number;
}

export interface BigsoChartSeries {
  readonly label: string;
  readonly points: readonly BigsoChartDatum[];
}

const palette = ['var(--primary)', 'var(--color-body-muted)', 'var(--color-ink)', 'var(--color-body)'];

export function chartColor(index: number): string {
  return palette[index % palette.length];
}
