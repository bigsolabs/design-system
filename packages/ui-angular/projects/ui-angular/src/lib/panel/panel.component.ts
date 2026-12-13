import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'section[bigsoPanel]',
  standalone: true,
  template: '<ng-content />',
  styleUrl: './panel.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoPanelComponent {}
