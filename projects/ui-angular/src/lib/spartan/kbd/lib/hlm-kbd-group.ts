import { Directive } from '@angular/core';
import { classes } from '../../utils/index';

@Directive({
	selector: 'kbd[hlmKbdGroup]',
	exportAs: 'hlmKbdGroup',
	host: {
		'data-slot': 'kbd-group',
	},
})
export class HlmKbdGroup {
	constructor() {
		classes(() => 'spartan-kbd-group inline-flex items-center');
	}
}
