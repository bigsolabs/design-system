import { Directive } from '@angular/core';
import { HlmInput } from '../../input/index';
import { classes } from '../../utils/index';

@Directive({
	selector: 'input[hlmInputGroupInput]',
	exportAs: 'hlmInputGroupInput',
	hostDirectives: [HlmInput],
	host: { 'data-slot': 'input-group-control' },
})
export class HlmInputGroupInput {
	constructor() {
		classes(() => `spartan-input-group-input flex-1`);
	}
}
