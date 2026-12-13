import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmBadgeImports } from '@bigso/ui';
import { HlmFieldImports } from '@bigso/ui';
import { HlmInputImports } from '@bigso/ui';

@Component({
	selector: 'spartan-input-badge',
	imports: [HlmInputImports, HlmFieldImports, HlmBadgeImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'min-w-xs sm:min-w-sm' },
	template: `
		<hlm-field>
			<label hlmFieldLabel for="input-badge">
				Webhook URL
				<span hlmBadge variant="secondary" class="ml-auto">Beta</span>
			</label>
			<input hlmInput id="input-badge" type="url" placeholder="https://api.example.com/webhook" />
		</hlm-field>
	`,
})
export class InputBadge {}
