import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmBadgeImports } from '@bigso/ui';
import { HlmSpinnerImports } from '@bigso/ui';

@Component({
	selector: 'spartan-badge-spinner-preview',
	imports: [HlmBadgeImports, HlmSpinnerImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="flex w-full flex-wrap justify-center gap-2">
			<span hlmBadge variant="destructive">
				<hlm-spinner class="text-xs" />
				Deleting
			</span>
			<span hlmBadge variant="outline">
				Bookmark
				<hlm-spinner class="text-xs" />
			</span>
		</div>
	`,
})
export class BadgeSpinnerPreview {}
