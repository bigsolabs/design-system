import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert } from '@ng-icons/lucide';
import { HlmAlertImports } from '@bigso/ui';

@Component({
	selector: 'spartan-alert-destructive',
	imports: [HlmAlertImports, NgIcon],
	providers: [provideIcons({ lucideCircleAlert })],
	template: `
		<hlm-alert variant="destructive" class="max-w-md">
			<ng-icon name="lucideCircleAlert" />
			<h4 hlmAlertTitle>Payment failed</h4>
			<p hlmAlertDescription>Your payment could not be processed. Please check your payment method and try again.</p>
		</hlm-alert>
	`,
})
export class AlertDestructive {}
