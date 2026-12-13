import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmTabsImports } from '@bigso/ui';

@Component({
	selector: 'spartan-tabs-basic',
	imports: [HlmTabsImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<hlm-tabs tab="home">
			<hlm-tabs-list>
				<button hlmTabsTrigger="home">Home</button>
				<button hlmTabsTrigger="settings">Settings</button>
			</hlm-tabs-list>
		</hlm-tabs>
	`,
})
export class TabsBasicPreview {}
