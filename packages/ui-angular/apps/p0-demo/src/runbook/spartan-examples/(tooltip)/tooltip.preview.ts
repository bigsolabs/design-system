import { Component } from '@angular/core';
import { HlmButtonImports } from '@bigso/ui';
import { HlmTooltipImports } from '@bigso/ui';

@Component({
	selector: 'spartan-tooltip-preview',
	imports: [HlmTooltipImports, HlmButtonImports],
	template: `
		<button hlmTooltip="Add to library" hlmBtn variant="outline">Default</button>
	`,
})
export class TooltipPreview {}

export const defaultImports = `
import { HlmTooltipImports } from '@bigso/ui';
`;
export const defaultSkeleton = `<button hlmTooltip="Add to library"  hlmBtn variant="outline">Default</button>`;
