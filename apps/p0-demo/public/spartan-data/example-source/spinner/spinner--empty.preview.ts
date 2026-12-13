import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButtonImports } from '@bigso/ui';
import { HlmEmptyImports } from '@bigso/ui';
import { HlmSpinnerImports } from '@bigso/ui';

@Component({
	selector: 'spartan-spinner-empty-preview',
	imports: [HlmSpinnerImports, HlmEmptyImports, HlmButtonImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<hlm-empty>
			<hlm-empty-header>
				<hlm-empty-media variant="icon">
					<hlm-spinner />
				</hlm-empty-media>
				<div hlmEmptyTitle>Processing your request</div>
				<div hlmEmptyDescription>Please wait while we process your request. Do not refresh the page.</div>
			</hlm-empty-header>
			<hlm-empty-content>
				<button hlmBtn variant="outline" size="sm">Cancel</button>
			</hlm-empty-content>
		</hlm-empty>
	`,
})
export class SpartanSpinnerEmptyPreview {}
