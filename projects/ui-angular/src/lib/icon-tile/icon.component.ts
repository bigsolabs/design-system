import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck, lucidePlus, lucideDownload } from '@ng-icons/lucide';

const icons = { lucideCheck, lucidePlus, lucideDownload };

@Component({
  selector: 'bigso-icon',
  imports: [NgIcon],
  providers: [provideIcons(icons)],
  host: { 'aria-hidden': 'true', class: 'inline-flex shrink-0' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-icon [name]="name()" />',
})
export class BigsoIconComponent {
  readonly name = input.required<keyof typeof icons>();
}
