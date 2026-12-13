import { Directive } from '@angular/core';
import { classes } from '../../utils/index';

@Directive({
	selector: '[hlmBubbleGroup],hlm-bubble-group',
	exportAs: 'hlmBubbleGroup',
	host: { 'data-slot': 'bubble-group' },
})
export class HlmBubbleGroup {
	constructor() {
		classes(() => 'spartan-bubble-group flex min-w-0 flex-col');
	}
}
