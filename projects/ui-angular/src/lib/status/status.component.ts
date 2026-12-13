import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export type BigsoStatusTone = 'success' | 'warning' | 'error' | 'info';

@Component({
  selector: 'bigso-status',
  standalone: true,
  template: `
    <span class="status" [class.status--success]="tone === 'success'" [class.status--warning]="tone === 'warning'" [class.status--error]="tone === 'error'" [class.status--info]="tone === 'info'" [attr.role]="announcement === 'off' ? null : tone === 'error' ? 'alert' : 'status'" [attr.aria-live]="announcement === 'off' ? null : tone === 'error' ? 'assertive' : 'polite'">
      <span class="status__indicator" aria-hidden="true"></span>
      <ng-content />
    </span>
  `,
  styleUrl: './status.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoStatusComponent {
  @Input() tone: BigsoStatusTone = 'info';
  @Input() announcement: 'auto' | 'off' = 'auto';
}
