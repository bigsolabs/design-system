import { Component, signal } from '@angular/core';
import { HlmSliderImports } from '@bigso/ui';

@Component({
	selector: 'spartan-slider-ticks',
	imports: [HlmSliderImports],
	styles: `
		:host {
			display: block;
			width: 60%;
		}
	`,
	template: `
		<hlm-slider [(value)]="value" [showTicks]="true" />
	`,
})
export class SliderTicks {
	public readonly value = signal([50]);
}
