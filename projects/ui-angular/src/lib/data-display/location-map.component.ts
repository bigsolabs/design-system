import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { HlmButtonImports } from '../spartan/button/index';

export interface BigsoMapLocation {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
  readonly x: number;
  readonly y: number;
  readonly outline?: string;
}

@Component({
  selector: 'bigso-location-map',
  imports: [HlmButtonImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (locations().length) {
      <figure class="m-0 grid gap-3">
        <svg class="block w-full rounded-xl border border-border bg-muted" viewBox="0 0 320 210"
          role="img" [attr.aria-label]="label()">
          @if (districts()) {
            @for (position of streets; track position) {
              <line [attr.x1]="position" [attr.x2]="position" y1="12" y2="198" class="stroke-border" stroke-width="2" />
              <line x1="12" x2="308" [attr.y1]="position * 0.66" [attr.y2]="position * 0.66" class="stroke-border" stroke-width="2" />
            }
          }
          @for (location of locations(); track location.id; let index = $index) {
            @if (location.outline) {
              <polygon [attr.points]="location.outline" [class.fill-primary]="active()?.id === location.id"
                [class.fill-card]="active()?.id !== location.id" class="stroke-border" stroke-width="2" />
            }
            <circle [attr.cx]="location.x" [attr.cy]="location.y" r="13" class="fill-primary stroke-background"
              [attr.stroke-width]="active()?.id === location.id ? 3 : 1" />
            <text [attr.x]="location.x" [attr.y]="location.y" dominant-baseline="central" text-anchor="middle"
              class="fill-primary-foreground text-xs font-semibold">{{ index + 1 }}</text>
          }
        </svg>
        <figcaption class="grid gap-2">
          <div class="flex flex-wrap gap-2" role="group" [attr.aria-label]="selectionLabel()">
            @for (location of locations(); track location.id; let index = $index) {
              <button hlmBtn type="button" variant="outline" class="min-h-11 min-w-11"
                [attr.aria-pressed]="active()?.id === location.id" (click)="selected.set(location.id)">
                <span aria-hidden="true">{{ index + 1 }}.</span> {{ location.label }}
              </button>
            }
          </div>
          <p role="status" class="min-h-11 text-sm text-muted-foreground">
            @if (active(); as item) { <strong class="text-foreground">{{ item.label }}</strong> · {{ item.detail }} }
          </p>
        </figcaption>
      </figure>
    } @else {
      <p class="text-sm text-muted-foreground">No hay ubicaciones para mostrar.</p>
    }
  `,
})
export class BigsoLocationMapComponent {
  readonly label = input.required<string>();
  readonly selectionLabel = input('Seleccionar ubicación');
  readonly locations = input.required<readonly BigsoMapLocation[]>();

  protected readonly selected = signal<string | null>(null);
  protected readonly active = computed(() =>
    this.locations().find(location => location.id === this.selected()) ?? this.locations()[0]);
  protected readonly districts = computed(() => !this.locations().some(location => location.outline));
  protected readonly streets = [45, 85, 125, 165, 205, 245, 285];
}
