import { Component } from '@angular/core';
import { HlmButtonImports } from '@bigso/ui';
import { HlmButtonGroupImports } from '@bigso/ui';

@Component({
	selector: 'spartan-button-group-separator',
	imports: [HlmButtonImports, HlmButtonGroupImports],
	template: `
		<div hlmButtonGroup>
			<button hlmBtn variant="secondary" size="sm">Copy</button>
			<hlm-button-group-separator />
			<button hlmBtn variant="secondary" size="sm">Paste</button>
		</div>
	`,
})
export class ButtonGroupSeparator {}
