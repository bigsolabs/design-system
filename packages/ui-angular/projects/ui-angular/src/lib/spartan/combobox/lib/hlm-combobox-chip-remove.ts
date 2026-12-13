import { Directive } from '@angular/core';
import { BrnComboboxChipRemove } from '@spartan-ng/brain/combobox';
import { buttonVariants } from '../../button/index';
import { classes } from '../../utils/index';

@Directive({
	selector: 'button[hlmComboboxChipRemove]',
	exportAs: 'hlmComboboxChipRemove',
	hostDirectives: [BrnComboboxChipRemove],
	host: { 'data-slot': 'combobox-chip-remove' },
})
export class HlmComboboxChipRemove {
	constructor() {
		classes(() => ['spartan-combobox-chip-remove', buttonVariants({ variant: 'ghost', size: 'icon-xs' })]);
	}
}
