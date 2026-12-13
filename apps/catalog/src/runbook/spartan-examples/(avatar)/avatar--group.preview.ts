import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmAvatarImports } from '@bigso/ui';

@Component({
	selector: 'spartan-avatar-group-preview',
	imports: [HlmAvatarImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<hlm-avatar-group class="grayscale">
			<hlm-avatar>
				<img hlmAvatarImage src="../assets/avatar.svg" alt="@spartan-ui logo" class="grayscale" />
				<span hlmAvatarFallback>RG</span>
			</hlm-avatar>
			<hlm-avatar>
				<img hlmAvatarImage src="../assets/avatar.svg" alt="@spartan-ui logo" class="grayscale" />
				<span hlmAvatarFallback>RG</span>
			</hlm-avatar>
			<hlm-avatar>
				<img hlmAvatarImage src="../assets/avatar.svg" alt="@spartan-ui logo" class="grayscale" />
				<span hlmAvatarFallback>RG</span>
			</hlm-avatar>
		</hlm-avatar-group>
	`,
})
export class AvatarGroupPreview {}
