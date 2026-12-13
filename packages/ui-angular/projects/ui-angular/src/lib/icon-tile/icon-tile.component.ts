import { ChangeDetectionStrategy, Component, HostBinding, Input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck, lucideGrid2x2, lucideTriangleAlert } from '@ng-icons/lucide';

const icons = { lucideCheck, lucideGrid2x2, lucideTriangleAlert };

@Component({
  selector: 'bigso-icon-tile',
  standalone: true,
  imports: [NgIcon],
  providers: [provideIcons(icons)],
  template: '@if (icon) { <ng-icon [name]="icon" /> } @else { <ng-content /> }',
  host: { 'aria-hidden': 'true' },
  styleUrl: './icon-tile.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoIconTileComponent {
  @Input() @HostBinding('attr.size') size: 'small' | 'medium' = 'medium';
  @Input() icon?: keyof typeof icons;
}
