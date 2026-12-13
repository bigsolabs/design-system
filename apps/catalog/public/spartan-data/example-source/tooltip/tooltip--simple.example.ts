import { Component } from '@angular/core';
import { HlmButtonImports } from '@bigso/ui';
import { HlmTooltipImports } from '@bigso/ui';

@Component({
	selector: 'spartan-tooltip-simple',
	imports: [HlmButtonImports, HlmTooltipImports],
	template: `
		<button [hlmTooltip]="'Simple tooltip'" hlmBtn variant="outline">Simple</button>
	`,
})
export class TooltipSimple {}
