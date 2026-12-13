import { Directive } from '@angular/core';
import { classes } from '../../utils/index';

@Directive({
	selector: '[hlmCardTitle]',
	exportAs: 'hlmCardTitle',
	host: { 'data-slot': 'card-title' },
})
export class HlmCardTitle {
	constructor() {
		classes(() => 'text-base font-medium');
	}
}
