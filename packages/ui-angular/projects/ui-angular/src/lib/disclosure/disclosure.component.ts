import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'bigso-disclosure',
  standalone: true,
  template: `
    <details>
      <summary>{{ summary }}</summary>
      <div class="content"><ng-content /></div>
    </details>
  `,
  styleUrl: './disclosure.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoDisclosureComponent {
  @Input({ required: true }) summary = '';
}
