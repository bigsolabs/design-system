import { Component } from '@angular/core';
import { HlmFieldImports } from '@bigso/ui';
import { HlmSwitch } from '@bigso/ui';

@Component({
	selector: 'spartan-switch-disabled',
	imports: [HlmFieldImports, HlmSwitch],
	template: `
		<hlm-field orientation="horizontal" data-disabled="true">
			<hlm-switch inputId="switch-disabled" disabled />
			<label hlmFieldLabel for="switch-disabled">Disabled</label>
		</hlm-field>
	`,
})
export class SwitchDisabled {}
