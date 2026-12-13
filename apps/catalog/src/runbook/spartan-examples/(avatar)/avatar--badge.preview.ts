import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmAvatarImports } from '@bigso/ui';

@Component({
	selector: 'spartan-avatar-badge-preview',
	imports: [HlmAvatarImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<hlm-avatar>
			<img hlmAvatarImage src="../assets/avatar.svg" alt="@spartan-ui logo" />
			<span hlmAvatarFallback>RG</span>
			<hlm-avatar-badge class="bg-red-600 dark:bg-red-800" />
		</hlm-avatar>
	`,
})
export class AvatarBadgePreview {}
