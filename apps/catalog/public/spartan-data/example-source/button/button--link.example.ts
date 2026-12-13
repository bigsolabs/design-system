import { Component } from '@angular/core';
import { HlmButtonImports } from '@bigso/ui';

@Component({
	selector: 'spartan-button-link',
	imports: [HlmButtonImports],
	template: `
		<button hlmBtn variant="link">Link</button>
	`,
})
export class ButtonLink {}
