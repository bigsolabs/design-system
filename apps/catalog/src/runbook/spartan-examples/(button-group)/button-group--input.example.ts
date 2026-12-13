import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideSearch } from '@ng-icons/lucide';
import { HlmButtonImports } from '@bigso/ui';
import { HlmButtonGroupImports } from '@bigso/ui';

import { HlmInputImports } from '@bigso/ui';

@Component({
	selector: 'spartan-button-group-input',
	imports: [HlmButtonImports, HlmButtonGroupImports, HlmInputImports, NgIcon],
	providers: [provideIcons({ lucideSearch })],
	template: `
		<div hlmButtonGroup>
			<input hlmInput placeholder="Search..." />
			<button hlmBtn variant="outline">
				<ng-icon name="lucideSearch" />
			</button>
		</div>
	`,
})
export class ButtonGroupInput {}
