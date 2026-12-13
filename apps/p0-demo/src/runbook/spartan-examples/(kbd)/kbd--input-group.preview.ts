import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideSearch } from '@ng-icons/lucide';
import { HlmInputGroupImports } from '@bigso/ui';
import { HlmKbdImports } from '@bigso/ui';

@Component({
	selector: 'spartan-kbd-input-group-preview',
	imports: [HlmKbdImports, HlmInputGroupImports, NgIcon],
	providers: [provideIcons({ lucideSearch })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="flex w-full max-w-xs flex-col gap-6">
			<div hlmInputGroup>
				<input hlmInputGroupInput placeholder="Search..." />
				<div hlmInputGroupAddon>
					<ng-icon name="lucideSearch" />
				</div>
				<div hlmInputGroupAddon align="inline-end">
					<kbd hlmKbd>⌘</kbd>
					<kbd hlmKbd>K</kbd>
				</div>
			</div>
		</div>
	`,
})
export class KbdInputGroupPreview {}
