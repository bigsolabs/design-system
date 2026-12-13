import { Component } from '@angular/core';
import { HlmCheckboxImports } from '@bigso/ui';
import { HlmLabelImports } from '@bigso/ui';

@Component({
	selector: 'spartan-label-preview',
	imports: [HlmLabelImports, HlmCheckboxImports],
	template: `
		<div class="flex gap-2">
			<hlm-checkbox inputId="terms" />
			<label hlmLabel for="terms">Accept terms and conditions</label>
		</div>
	`,
})
export class LabelPreview {}

export const defaultImports = `
import { HlmLabelImports } from '@bigso/ui';
`;
export const defaultSkeleton = '<label hlmLabel for="email">Your email address</label>';
