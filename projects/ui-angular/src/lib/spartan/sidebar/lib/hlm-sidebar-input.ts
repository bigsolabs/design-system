import { Directive } from '@angular/core';
import { HlmInput } from '../../input/index';
import { classes } from '../../utils/index';

@Directive({
	selector: 'input[hlmSidebarInput]',
	exportAs: 'hlmSidebarInput',
	hostDirectives: [HlmInput],
	host: {
		'data-slot': 'sidebar-input',
		'data-sidebar': 'input',
	},
})
export class HlmSidebarInput {
	constructor() {
		classes(() => 'bg-input/50 h-8 w-full shadow-none');
	}
}
