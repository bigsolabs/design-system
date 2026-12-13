import { Component, signal } from '@angular/core';
import { HlmSliderImports } from '@bigso/ui';

@Component({
	selector: 'spartan-slider-range',
	imports: [HlmSliderImports],
	styles: `
		:host {
			display: block;
			width: 60%;
		}
	`,
	template: `
		<hlm-slider [(value)]="value" />
	`,
})
export class SliderRange {
	public readonly value = signal([25, 50]);
}
