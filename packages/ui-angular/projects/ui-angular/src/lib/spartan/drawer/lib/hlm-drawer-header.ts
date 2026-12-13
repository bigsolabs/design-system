import { Directive } from '@angular/core';
import { classes } from '../../utils/index';

@Directive({
	selector: '[hlmDrawerHeader],hlm-drawer-header',
	exportAs: 'hlmDrawerHeader',
	host: { 'data-slot': 'drawer-header' },
})
export class HlmDrawerHeader {
	constructor() {
		classes(() => 'spartan-drawer-header flex flex-col');
	}
}
