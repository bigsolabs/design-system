import { Directive } from '@angular/core';
import { classes } from '../../utils/index';

@Directive({
	selector: '[hlmEmptyTitle]',
	exportAs: 'hlmEmptyTitle',
	host: { 'data-slot': 'empty-title' },
})
export class HlmEmptyTitle {
	constructor() {
		classes(() => 'spartan-empty-title');
	}
}
