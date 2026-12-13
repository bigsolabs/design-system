import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { type ChartOptions } from '@tanstack/angular-charts';
import { barY, defineChart, lineY } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { HLM_CHART_THEME, HlmChartImports } from '../spartan/chart/index';

export interface BigsoChartPoint {
  readonly label: string;
  readonly value: number;
}

@Component({
  selector: 'bigso-series-chart',
  imports: [HlmChartImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (points().length) {
      <tanstack-chart hlmChart [options]="options()" class="min-w-0" />
      <details class="text-sm text-muted-foreground">
        <summary class="min-h-11 w-fit cursor-pointer content-center rounded outline-ring focus-visible:outline-2">
          Ver datos de {{ label() }}
        </summary>
        <dl class="grid grid-cols-2 gap-x-3 gap-y-1">
          @for (point of points(); track point.label) {
            <dt>{{ point.label }}</dt><dd class="text-end tabular-nums">{{ point.value }}</dd>
          }
        </dl>
      </details>
    } @else {
      <p class="text-sm text-muted-foreground">{{ emptyMessage() }}</p>
    }
  `,
})
export class BigsoSeriesChartComponent {
  readonly label = input.required<string>();
  readonly points = input.required<readonly BigsoChartPoint[]>();
  readonly kind = input<'bar' | 'line'>('bar');
  readonly emptyMessage = input('No hay datos para este período.');

  protected readonly options = computed<ChartOptions<BigsoChartPoint, string, number>>(() => {
    const points = this.points();
    const line = this.kind() === 'line';
    const marks = line
      ? [lineY(points, { x: 'label', y: 'value', stroke: 'var(--primary)' })]
      : [barY(points, { x: 'label', y: 'value', fill: 'var(--primary)' })];
    const values = points.map(point => point.value);

    return {
      ariaLabel: this.label(),
      height: 240,
      definition: defineChart({
        marks,
        theme: HLM_CHART_THEME,
        scales: {
          x: { scale: line ? () => scalePoint<string>().padding(0.45) : () => scaleBand<string>().padding(0.32) },
          y: {
            scale: scaleLinear().domain([Math.min(0, ...values), Math.max(1, ...values)]),
            nice: true,
            grid: true,
            axis: { ticks: { count: 4 } },
          },
        },
      }),
    };
  });
}
