import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButtonImports } from '@bigso/ui';
import { HlmFieldImports } from '@bigso/ui';
import { HlmInputImports } from '@bigso/ui';

@Component({
	selector: 'spartan-input-inline',
	imports: [HlmInputImports, HlmFieldImports, HlmButtonImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'min-w-xs sm:min-w-sm' },
	template: `
		<hlm-field orientation="horizontal">
			<input hlmInput type="search" placeholder="Search..." />
			<button hlmBtn>Search</button>
		</hlm-field>
	`,
})
export class InputInline {}
