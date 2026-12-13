import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmItemImports } from '@bigso/ui';
import { HlmSpinnerImports } from '@bigso/ui';

@Component({
	selector: 'spartan-spinner-preview',
	imports: [HlmSpinnerImports, HlmItemImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="flex w-full max-w-xs flex-col gap-4 [--radius:1rem]">
			<div hlmItem variant="muted">
				<hlm-item-media>
					<hlm-spinner />
				</hlm-item-media>
				<hlm-item-content>
					<div hlmItemTitle class="line-clamp-1">Processing payment...</div>
				</hlm-item-content>
				<hlm-item-content>
					<span class="text-sm tabular-nums">$100.00</span>
				</hlm-item-content>
			</div>
		</div>
	`,
})
export class SpinnerPreview {}

export const defaultImports = `
import { HlmSpinnerImports } from '@bigso/ui';
`;
export const defaultSkeleton = `
<hlm-spinner class="text-base md:text-lg" />
`;
