import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButtonImports } from '@bigso/ui';
import { HlmDatePickerImports } from '@bigso/ui';
import { HlmFieldImports } from '@bigso/ui';

@Component({
	selector: 'spartan-field-date-picker-preview',
	imports: [HlmButtonImports, HlmDatePickerImports, HlmFieldImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		class: 'w-full max-w-xs',
	},
	template: `
		<fieldset hlmFieldSet>
			<hlm-field-group>
				<hlm-field>
					<label hlmFieldLabel for="date-range">Date of birth</label>
					<hlm-date-picker buttonId="date-range" captionLayout="dropdown">
						<span>Enter your date of birth</span>
					</hlm-date-picker>
				</hlm-field>
			</hlm-field-group>
		</fieldset>
	`,
})
export class FieldDatePickerPreview {}
