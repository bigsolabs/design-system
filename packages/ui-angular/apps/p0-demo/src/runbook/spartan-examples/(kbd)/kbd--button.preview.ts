import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButtonImports } from '@bigso/ui';
import { HlmKbdImports } from '@bigso/ui';

@Component({
	selector: 'spartan-kbd-button-preview',
	imports: [HlmKbdImports, HlmButtonImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="flex flex-wrap items-center gap-4">
			<button hlmBtn variant="outline" size="sm" class="pr-2">
				Accept
				<kbd hlmKbd>⏎</kbd>
			</button>
			<button hlmBtn variant="outline" size="sm" class="pr-2">
				Cancel
				<kbd hlmKbd>Esc</kbd>
			</button>
		</div>
	`,
})
export class KbdButtonPreview {}
