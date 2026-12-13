import { Component } from '@angular/core';
import { HlmDatePickerImports } from '@bigso/ui';
import { HlmFieldImports } from '@bigso/ui';

@Component({
	selector: 'spartan-date-picker-multiple',
	imports: [HlmDatePickerImports, HlmFieldImports],
	template: `
		<hlm-field>
			<label hlmFieldLabel for="date-multi">Date Picker Multiple</label>
			<hlm-date-picker-multi
				[minDate]="minDate"
				[maxDate]="maxDate"
				[autoCloseOnMaxSelection]="true"
				[minSelection]="2"
				[maxSelection]="6"
			>
				<hlm-date-picker-trigger buttonId="date-multi">Pick dates</hlm-date-picker-trigger>
			</hlm-date-picker-multi>
		</hlm-field>
	`,
})
export class DatePickerMultipleExample {
	/** The minimum date */
	public minDate = new Date(2023, 0, 1);

	/** The maximum date */
	public maxDate = new Date(2030, 11, 31);
}
