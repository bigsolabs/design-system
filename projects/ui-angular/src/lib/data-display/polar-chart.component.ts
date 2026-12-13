import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import type { ChartOptions } from '@tanstack/angular-charts';
import { defineChart } from '@tanstack/charts';
import { angleGrid, polar, radialArc, radialGrid, radialLine } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { BigsoCheckboxComponent } from '../checkbox/checkbox.component';
import { HLM_CHART_THEME, HlmChartImports } from '../spartan/chart/index';
import { chartColor, type BigsoChartSeries } from './chart-data';
import { BigsoChartValuesComponent } from './chart-values.component';

export type BigsoPolarChartKind = 'pie' | 'donut' | 'radar' | 'radial' | 'semicircle' | 'rings' | 'arc';

const turn = 2 * Math.PI;

@Component({
  selector: 'bigso-polar-chart',
  imports: [BigsoChartValuesComponent, BigsoCheckboxComponent, HlmChartImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (series().length) {
      @if (showLegend()) {
        <fieldset class="mb-2">
          <legend class="text-sm font-medium">Series visibles</legend>
          <div class="flex flex-wrap gap-x-4">
            @for (item of series(); track item.label; let index = $index) {
              <bigso-checkbox [id]="id() + '-' + index" [checked]="!hidden().has(item.label)"
                (checkedChange)="setVisibility(item.label, $event)">
                <span aria-hidden="true" class="mr-1 inline-block size-3 rounded-sm" [style.background-color]="color(index)"></span>
                {{ item.label }}
              </bigso-checkbox>
            }
          </div>
        </fieldset>
      }
      @if (visible().length) {
        <tanstack-chart hlmChart [options]="options()" class="min-w-0" />
        @if (kind() === 'pie' || kind() === 'donut') {
          <ul aria-label="Categorías" class="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            @for (item of visible()[0].points; track item.label; let index = $index) {
              <li class="flex items-center gap-2">
                <span aria-hidden="true" class="size-3 rounded-sm border border-border" [style.background-color]="color(index)"></span>
                {{ item.label }}
              </li>
            }
          </ul>
        }
        <bigso-chart-values [label]="label()" [series]="visible()" [unit]="unit()" />
      } @else {
        <p role="status" class="text-sm text-muted-foreground">Selecciona una serie para ver sus datos.</p>
      }
    } @else {
      <p class="text-sm text-muted-foreground">No hay datos para esta gráfica.</p>
    }
  `,
})
export class BigsoPolarChartComponent {
  readonly id = input.required<string>();
  readonly label = input.required<string>();
  readonly series = input.required<readonly BigsoChartSeries[]>();
  readonly kind = input.required<BigsoPolarChartKind>();
  readonly unit = input('');
  readonly limit = input(100);
  readonly showLegend = input(false);

  protected readonly color = chartColor;
  protected readonly hidden = signal<ReadonlySet<string>>(new Set());
  protected readonly visible = computed(() => this.series().filter(item => item.points.length && !this.hidden().has(item.label)));

  protected readonly options = computed<ChartOptions>(() => {
    const kind = this.kind();
    const visible = this.visible();
    const options = { ariaLabel: this.label(), height: kind === 'semicircle' ? 215 : 255 };
    if (kind === 'radar') {
      const dimensions = new Set<string>();
      for (const item of this.series()) {
        for (const point of item.points) dimensions.add(point.label);
      }
      const marks = visible.map(item => {
        const index = this.series().indexOf(item);
        return radialLine([...item.points, item.points[0]], {
          className: 'bigso-radar-series',
          angle: 'label', radius: 'value', stroke: chartColor(index), strokeWidth: 2.5,
          strokeDasharray: index > 0 ? '5 3' : undefined,
        });
      });
      return {
        ...options,
        definition: defineChart({
          theme: HLM_CHART_THEME,
          scales: { x: null, y: null },
          marks: [polar({
            inset: 30,
            marks,
            scales: {
              angle: { scale: scalePoint<string>().domain(dimensions) },
              radius: { scale: scaleLinear().domain([0, Math.max(1, this.limit())]) },
            },
            guides: [
              radialGrid({ shape: 'polygon', ticks: 4, labels: false, stroke: 'var(--muted-foreground)', strokeOpacity: 0.5 }),
              angleGrid({ labels: true, labelOffset: 10, labelFill: 'var(--foreground)', strokeOpacity: 0.4 }),
            ],
          })],
        }),
      };
    }

    const points = visible[0]?.points ?? [];
    const segments = kind === 'pie' || kind === 'donut';
    const total = points.reduce((sum, point) => sum + Math.max(0, point.value), 0);
    let offset = 0;
    const slices = points.map((point, index) => {
      const startAngle = offset;
      offset += total ? Math.max(0, point.value) / total * turn : 0;
      return { ...point, startAngle, endAngle: offset, fill: chartColor(index) };
    });
    const sweep = kind === 'semicircle' ? Math.PI : kind === 'arc' ? 1.5 * Math.PI : turn;
    const start = sweep === turn ? 0 : -sweep / 2;
    const rings = kind === 'rings' ? points : points.slice(0, 1);
    const arcs = [radialArc(slices, {
      key: 'label', startAngle: 'startAngle', endAngle: 'endAngle', fill: row => row.fill,
      innerRadius: ({ radius }) => kind === 'donut' ? radius * 0.52 : 0,
      stroke: 'var(--card)', strokeWidth: 2,
    })];
    const gauges = [];
    if (!segments) {
      for (const [index, point] of rings.entries()) {
        const outer = 1 - index * (0.62 / rings.length);
        const inner = outer - 0.36 / rings.length;
        const end = start + Math.min(1, Math.max(0, point.value / Math.max(1, this.limit()))) * sweep;
        const radii = {
          innerRadius: ({ radius }: { radius: number }) => radius * inner,
          outerRadius: ({ radius }: { radius: number }) => radius * outer,
        };
        gauges.push(
          radialArc([{ end }], { ...radii, startAngle: () => start, endAngle: () => start + sweep, fill: 'var(--border)' }),
          radialArc([{ end }], { ...radii, startAngle: () => start, endAngle: 'end', fill: chartColor(index) }),
        );
      }
    }
    return {
      ...options,
      definition: defineChart({
        theme: HLM_CHART_THEME,
        scales: { x: null, y: null },
        marks: [polar({ scales: { angle: null, radius: null }, inset: 12, marks: segments ? arcs : gauges })],
      }),
    };
  });

  protected setVisibility(label: string, visible: boolean): void {
    this.hidden.update(previous => {
      const updated = new Set(previous);
      if (visible) updated.delete(label);
      else updated.add(label);
      return updated;
    });
  }
}
