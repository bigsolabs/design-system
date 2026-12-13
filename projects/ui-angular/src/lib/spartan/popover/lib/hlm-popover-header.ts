import { Directive } from '@angular/core';
import { classes } from '../../utils/index';

@Directive({
	selector: '[hlmPopoverHeader],hlm-popover-header',
	exportAs: 'hlmPopoverHeader',
	host: { 'data-slot': 'popover-header' },
})
export class HlmPopoverHeader {
	constructor() {
		classes(() => 'spartan-popover-header');
	}
}
