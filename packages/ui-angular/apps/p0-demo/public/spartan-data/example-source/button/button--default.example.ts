import { Component } from '@angular/core';
import { HlmButtonImports } from '@bigso/ui';

@Component({
	selector: 'spartan-button-default-preview',
	imports: [HlmButtonImports],
	template: `
		<button hlmBtn>Button</button>
	`,
})
export class ButtonDefaultPreview {}
