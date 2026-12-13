import { Component } from '@angular/core';
import { HlmLabel } from '@bigso/ui';
import { HlmSwitch } from '@bigso/ui';

@Component({
	selector: 'spartan-switch-preview',
	imports: [HlmLabel, HlmSwitch],
	template: `
		<label class="flex items-center" hlmLabel>
			<hlm-switch class="mr-2" />
			Airplane mode
		</label>
	`,
})
export class SwitchPreview {}

export const defaultImports = `
import { HlmSwitch } from '@bigso/ui';
`;
export const defaultSkeleton = `
<hlm-switch />
`;
