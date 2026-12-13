import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCopy } from '@ng-icons/lucide';
import { HlmButtonImports } from '@bigso/ui';
import { HlmButtonGroupImports } from '@bigso/ui';

import { HlmInputImports } from '@bigso/ui';

@Component({
	selector: 'spartan-button-group-with-text',
	imports: [HlmButtonImports, HlmInputImports, HlmButtonGroupImports, NgIcon],
	providers: [provideIcons({ lucideCopy })],
	template: `
		<div hlmButtonGroup>
			<span hlmButtonGroupText>https://</span>
			<input hlmInput placeholder="Website url" class="z-10" />
			<button hlmBtn variant="outline" size="icon">
				<ng-icon name="lucideCopy" />
			</button>
		</div>
	`,
})
export class ButtonGroupWithText {}
