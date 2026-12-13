import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'div[bigsoEmptyState]',
  standalone: true,
  template: '<ng-content />',
  styleUrl: './empty-state.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'status', 'aria-live': 'polite' },
})
export class BigsoEmptyStateComponent {}
