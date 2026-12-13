import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'article[bigsoCard]',
  standalone: true,
  template: '<ng-content />',
  styleUrl: './card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoCardComponent {}
