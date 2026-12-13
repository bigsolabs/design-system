import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { BigsoChartSeries } from './chart-data';

@Component({
  selector: 'bigso-chart-values',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <details class="text-sm text-muted-foreground">
      <summary class="min-h-11 w-fit cursor-pointer content-center rounded outline-ring focus-visible:outline-2">
        Ver datos de {{ label() }}
      </summary>
      @for (entry of series(); track entry.label) {
        @if (series().length > 1) { <p class="mt-2 font-medium text-foreground">{{ entry.label }}</p> }
        <dl class="grid grid-cols-2 gap-x-3 gap-y-1">
          @for (point of entry.points; track point.label) {
            <dt>{{ point.label }}</dt><dd class="text-end tabular-nums">@if (point.start !== undefined) { {{ point.start }}– }{{ point.value }}{{ unit() }}</dd>
          }
        </dl>
      }
    </details>
  `,
})
export class BigsoChartValuesComponent {
  readonly label = input.required<string>();
  readonly series = input.required<readonly BigsoChartSeries[]>();
  readonly unit = input('');
}
