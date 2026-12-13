import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButtonImports } from '@bigso/ui';
import { HlmSpinnerImports } from '@bigso/ui';

@Component({
	selector: 'spartan-spinner-button-preview',
	imports: [HlmSpinnerImports, HlmButtonImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="flex flex-col items-center gap-4">
			<button hlmBtn size="sm" disabled>
				<hlm-spinner />
				Loading...
			</button>
			<button hlmBtn variant="outline" size="sm" disabled>
				<hlm-spinner />
				Please wait
			</button>
			<button hlmBtn variant="secondary" size="sm" disabled>
				<hlm-spinner />
				Processing
			</button>
		</div>
	`,
})
export class SpartanSpinnerButtonPreview {}
