import { Component, signal } from '@angular/core';
import { HlmSliderImports } from '@bigso/ui';

@Component({
	selector: 'spartan-slider-preview',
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
export class SliderPreview {
	public readonly value = signal([75]);
}

export const defaultImports = `
import { HlmSliderImports } from '@bigso/ui';
`;
export const defaultSkeleton = `
<hlm-slider />
`;
