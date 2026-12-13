import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmAvatarImports } from '@bigso/ui';

@Component({
	selector: 'spartan-avatar-ng-optimized-image-preview',
	imports: [HlmAvatarImports, NgOptimizedImage],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<hlm-avatar>
			<img hlmAvatarImage ngSrc="./assets/avatar.svg" fill alt="@spartan-ui logo" class="grayscale" />
			<span hlmAvatarFallback>RG</span>
		</hlm-avatar>
	`,
})
export class AvatarNgOptimizedImagePreview {}
