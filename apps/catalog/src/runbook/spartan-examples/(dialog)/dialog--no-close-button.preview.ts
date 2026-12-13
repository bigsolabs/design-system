import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButtonImports } from '@bigso/ui';
import { HlmDialogImports } from '@bigso/ui';
import { HlmFieldImports } from '@bigso/ui';
import { HlmInputImports } from '@bigso/ui';

@Component({
	selector: 'spartan-dialog-no-close-button',
	imports: [HlmDialogImports, HlmFieldImports, HlmInputImports, HlmButtonImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<hlm-dialog>
			<button hlmDialogTrigger hlmBtn variant="outline">No Close Button</button>
			<hlm-dialog-content [showCloseButton]="false" *hlmDialogPortal="let ctx" class="sm:max-w-sm">
				<hlm-dialog-header>
					<h3 hlmDialogTitle>No Close Button</h3>
					<p hlmDialogDescription>This dialog does not have a close button in the header.</p>
				</hlm-dialog-header>
			</hlm-dialog-content>
		</hlm-dialog>
	`,
})
export class DialogNoCloseButton {}
