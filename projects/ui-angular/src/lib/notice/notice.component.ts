import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { HlmAlertImports } from '../spartan/alert/index';
export type BigsoNoticeTone = 'info' | 'success' | 'warning' | 'error';
@Component({selector:'bigso-notice',standalone:true,imports:[HlmAlertImports],template:`
<div hlmAlert class="notice" [class.notice--success]="tone==='success'" [class.notice--warning]="tone==='warning'" [class.notice--error]="tone==='error'" [attr.data-tone]="tone" [attr.role]="announcement==='off' ? null : tone === 'error' ? 'alert' : 'status'" [attr.aria-live]="announcement==='off' ? null : tone === 'error' ? 'assertive' : 'polite'">
@if(title) { <div hlmAlertTitle>{{ title }}</div> }
<div hlmAlertDescription><ng-content /></div>
@if(action) { <div class="mt-3 flex flex-wrap gap-2"><ng-content select="[bigsoNoticeAction]" /></div> }
</div>`,styleUrl:'./notice.component.css',changeDetection:ChangeDetectionStrategy.OnPush})
export class BigsoNoticeComponent { @Input() tone:BigsoNoticeTone='info'; @Input() title=''; @Input() action=false; @Input() announcement:'auto'|'off'='auto'; }
