import { Directive } from '@angular/core';
import { classes } from '../../utils/index';

@Directive({
	selector: '[hlmSheetFooter],hlm-sheet-footer',
	exportAs: 'hlmSheetFooter',
	host: { 'data-slot': 'sheet-footer' },
})
export class HlmSheetFooter {
	constructor() {
		classes(() => 'gap-2 p-6 mt-auto flex flex-col');
	}
}
