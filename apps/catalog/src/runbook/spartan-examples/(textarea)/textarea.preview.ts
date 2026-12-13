import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmTextareaImports } from '@bigso/ui';

@Component({
	selector: 'spartan-textarea-preview',
	imports: [HlmTextareaImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'min-w-xs sm:min-w-sm' },
	template: `
		<textarea hlmTextarea placeholder="Type your message here."></textarea>
	`,
})
export class TextareaPreview {}

export const defaultImports = `
import { HlmTextareaImports } from '@bigso/ui';
`;

export const defaultSkeleton = `
<textarea hlmTextarea placeholder="Type your message here."></textarea>
`;
