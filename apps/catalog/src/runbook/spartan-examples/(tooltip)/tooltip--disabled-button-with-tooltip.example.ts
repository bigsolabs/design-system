import { Component } from '@angular/core';
import { HlmButtonImports } from '@bigso/ui';
import { HlmTooltipImports } from '@bigso/ui';

@Component({
	selector: 'spartan-tooltip-disabled-button-with-tooltip',
	imports: [HlmButtonImports, HlmTooltipImports],
	template: `
		<div hlmTooltip="Simple tooltip">
			<button hlmBtn variant="outline" disabled>Disabled Button</button>
		</div>
	`,
})
export class TooltipDisabledButtonWithTooltip {}
