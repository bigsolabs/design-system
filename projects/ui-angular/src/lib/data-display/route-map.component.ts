import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export interface BigsoMapStop {
  readonly label: string;
  readonly x: number;
  readonly y: number;
}

@Component({
  selector: 'bigso-route-map',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure class="m-0 grid gap-3">
      <svg class="block w-full rounded-xl border border-border bg-muted" viewBox="0 0 300 176"
        role="img" [attr.aria-label]="label()">
        @for (stop of stops(); track stop.label; let index = $index) {
          @if (stops()[index + 1]; as next) {
            <line [attr.x1]="stop.x" [attr.y1]="stop.y" [attr.x2]="next.x" [attr.y2]="next.y"
              class="stroke-primary" stroke-width="2" stroke-dasharray="4 3" />
          }
        }
        @for (stop of stops(); track stop.label; let index = $index) {
          <circle [attr.cx]="stop.x" [attr.cy]="stop.y" r="9" class="fill-primary" />
          <text [attr.x]="stop.x" [attr.y]="stop.y" text-anchor="middle" dominant-baseline="central"
            class="fill-primary-foreground text-[10px] font-semibold">{{ index + 1 }}</text>
        }
      </svg>
      <figcaption class="text-sm text-muted-foreground">
        <ol class="flex list-inside list-decimal flex-wrap gap-x-5 gap-y-1">
          @for (stop of stops(); track stop.label) {
            <li>{{ stop.label }}</li>
          }
        </ol>
      </figcaption>
    </figure>
  `,
})
export class BigsoRouteMapComponent {
  readonly label = input.required<string>();
  readonly stops = input.required<readonly BigsoMapStop[]>();
}
