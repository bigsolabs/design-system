import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { ChartOptions } from '@tanstack/angular-charts';
import { areaY, barX, barY, defineChart, lineY } from '@tanstack/charts';
import { group } from '@tanstack/charts/group';
import { stack } from '@tanstack/charts/stack';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { HLM_CHART_THEME, HlmChartImports } from '../spartan/chart/index';
import { chartColor, type BigsoChartDatum, type BigsoChartSeries } from './chart-data';
import { BigsoChartValuesComponent } from './chart-values.component';

export type BigsoCartesianChartKind = 'line' | 'area' | 'bar' | 'horizontal' | 'grouped' | 'stacked' | 'interval';

interface CartesianRow extends BigsoChartDatum {
  readonly series: string;
  readonly fill: string;
}

@Component({
  selector: 'bigso-cartesian-chart',
  imports: [BigsoChartValuesComponent, HlmChartImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (rows().length) {
      <tanstack-chart hlmChart [options]="options()" class="min-w-0" />
      @if (series().length > 1) {
        <ul aria-label="Series" class="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          @for (item of series(); track item.label; let index = $index) {
            <li class="flex items-center gap-2">
              <span aria-hidden="true" class="size-3 rounded-sm border border-border" [style.background-color]="color(index)"></span>
              {{ item.label }}
            </li>
          }
        </ul>
      }
      <bigso-chart-values [label]="label()" [series]="series()" [unit]="unit()" />
    } @else {
      <p class="text-sm text-muted-foreground">No hay datos para esta gráfica.</p>
    }
  `,
})
export class BigsoCartesianChartComponent {
  readonly label = input.required<string>();
  readonly series = input.required<readonly BigsoChartSeries[]>();
  readonly kind = input<BigsoCartesianChartKind>('line');
  readonly unit = input('');

  protected readonly color = chartColor;
  protected readonly rows = computed(() => {
    const rows: CartesianRow[] = [];
    for (const [index, series] of this.series().entries()) {
      for (const point of series.points) rows.push({ ...point, series: series.label, fill: chartColor(index) });
    }
    return rows;
  });

  protected readonly options = computed<ChartOptions<CartesianRow>>(() => {
    const kind = this.kind();
    const rows = this.rows();
    const verticalScales = {
      x: { scale: () => scaleBand<string>().padding(0.24) },
      y: { scale: () => scaleLinear(), nice: true, grid: true, axis: { ticks: { count: 4 } } },
    };
    const options = { ariaLabel: this.label(), height: 240 };
    if (kind === 'horizontal') {
      return {
        ...options,
        definition: defineChart({
          theme: HLM_CHART_THEME,
          marks: [barX(rows, { x: 'value', y: 'label', fill: row => row.fill, maxThickness: 24 })],
          scales: {
            x: { scale: () => scaleLinear(), nice: true, grid: true, axis: { ticks: { count: 4 } } },
            y: { scale: () => scaleBand<string>().padding(0.24) },
          },
        }),
      };
    }
    if (kind === 'line' || kind === 'area') {
      return {
        ...options,
        definition: defineChart({
          theme: HLM_CHART_THEME,
          marks: kind === 'line'
            ? [lineY(rows, { x: 'label', y: 'value', z: 'series', stroke: row => row.fill, strokeWidth: 2.5 })]
            : [
                areaY(rows, { x: 'label', y: 'value', z: 'series', fill: row => row.fill, fillOpacity: 0.25 }),
                lineY(rows, { x: 'label', y: 'value', z: 'series', stroke: row => row.fill, strokeWidth: 2.5 }),
              ],
          scales: { ...verticalScales, x: { scale: () => scalePoint<string>().padding(0.35) } },
        }),
      };
    }
    return {
      ...options,
      definition: defineChart({
        theme: HLM_CHART_THEME,
        marks: [barY(rows, {
          x: 'label', y: 'value', z: 'series', fill: row => row.fill, maxThickness: 36,
          y1: kind === 'interval' ? 'start' : undefined, y2: kind === 'interval' ? 'value' : undefined,
          layout: kind === 'stacked' ? stack() : kind === 'grouped' ? group({ padding: 0.12 }) : undefined,
        })],
        scales: verticalScales,
      }),
    };
  });
}
