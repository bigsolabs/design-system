import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { isInternalProductRoute } from './product-link.utils';

@Component({
  selector: 'bigso-product-link',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (isInternalRoute) {
      <a class="product-link" [routerLink]="href">
        <span class="product-link__mark" aria-hidden="true">
          @if (logoUrl) { <img [src]="logoUrl" alt=""> } @else { {{ name.charAt(0) || '?' }} }
        </span>
        <span class="product-link__copy"><strong>{{ name }}</strong><small>{{ description }}</small></span>
        <span class="product-link__arrow" aria-hidden="true">↗</span>
      </a>
    } @else {
      <a class="product-link" [attr.href]="href || null"
        [attr.target]="target || null" [attr.rel]="target === '_blank' ? 'noopener noreferrer' : null">
        <span class="product-link__mark" aria-hidden="true">
          @if (logoUrl) { <img [src]="logoUrl" alt=""> } @else { {{ name.charAt(0) || '?' }} }
        </span>
        <span class="product-link__copy"><strong>{{ name }}</strong><small>{{ description }}</small></span>
        <span class="product-link__arrow" aria-hidden="true">↗</span>
      </a>
    }
  `,
  styleUrl: './product-link.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoProductLinkComponent {
  @Input({ required: true }) href = '';
  @Input({ required: true }) name = '';
  @Input() description = '';
  @Input() logoUrl: string | null | undefined = null;
  @Input() target = '';

  get isInternalRoute(): boolean {
    return isInternalProductRoute(this.href, this.target);
  }
}
