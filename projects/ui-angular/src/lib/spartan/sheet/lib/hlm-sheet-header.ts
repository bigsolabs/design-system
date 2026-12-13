import { Directive } from '@angular/core';
import { classes } from '../../utils/index';

@Directive({
	selector: '[hlmSheetHeader],hlm-sheet-header',
	exportAs: 'hlmSheetHeader',
	host: { 'data-slot': 'sheet-header' },
})
export class HlmSheetHeader {
	constructor() {
		classes(() => 'gap-1.5 p-6 flex flex-col');
	}
}
