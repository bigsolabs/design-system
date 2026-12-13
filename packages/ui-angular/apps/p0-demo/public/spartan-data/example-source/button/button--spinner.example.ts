import { Component } from '@angular/core';
import { HlmButtonImports } from '@bigso/ui';
import { HlmSpinnerImports } from '@bigso/ui';

@Component({
	selector: 'spartan-button-spinner',
	imports: [HlmButtonImports, HlmSpinnerImports],
	host: {
		class: 'flex gap-2',
	},
	template: `
		<button hlmBtn variant="outline" disabled>
			<hlm-spinner data-icon="inline-start" />
			Generating
		</button>
		<button hlmBtn variant="secondary" disabled>
			Downloading
			<hlm-spinner data-icon="inline-start" />
		</button>
	`,
})
export class ButtonSpinner {}
