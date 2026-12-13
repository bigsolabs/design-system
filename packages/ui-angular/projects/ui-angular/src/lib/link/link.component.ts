import { booleanAttribute, ChangeDetectionStrategy, Component, HostBinding, Input, Optional } from '@angular/core';
import { Location } from '@angular/common';
import { Router, UrlTree } from '@angular/router';
import { isInternalBigsoLink, shouldHandleBigsoLinkClick, resolveBigsoLinkHref } from './link.utils';

export type BigsoLinkVariant = 'primary' | 'secondary' | 'quiet' | 'text' | 'muted' | 'skip' | 'resource';
export type BigsoLinkShape = 'rounded' | 'pill';

@Component({
  selector: 'bigso-link',
  standalone: true,
  imports: [],
  template: `
    <a
      class="link"
      [class.link--primary]="variant === 'primary'"
      [class.link--secondary]="variant === 'secondary'"
      [class.link--quiet]="variant === 'quiet'"
      [class.link--text]="variant === 'text'"
      [class.link--muted]="variant === 'muted'"
      [class.link--skip]="variant === 'skip'"
      [class.link--resource]="variant === 'resource'"
      [class.link--compact]="compact"
      [class.link--download]="download"
      [class.link--pill]="shape === 'pill'"
      [attr.href]="resolvedHref || null"
      (click)="onClick($event)"
      [attr.target]="target || null"
      [attr.rel]="rel || (target === '_blank' ? 'noopener noreferrer' : null)"
      [attr.download]="download ? '' : null"
      [attr.aria-label]="ariaLabel || null">
      <span class="link__content"><ng-content /></span>
    </a>
  `,
  styleUrl: './link.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoLinkComponent {
  @Input({ required: true }) set href(value: string) {
    this.hrefValue = value || '';
    this.updateRouteTree();
  }
  get href(): string { return this.hrefValue; }

  @Input() variant: BigsoLinkVariant = 'quiet';
  @Input() shape: BigsoLinkShape = 'rounded';
  @Input() set target(value: string) {
    this.targetValue = value || '';
    this.updateRouteTree();
  }
  get target(): string { return this.targetValue; }
  @Input() rel = '';
  @Input() ariaLabel = '';
  @Input({ transform: booleanAttribute }) compact = false;
  @Input({ transform: booleanAttribute }) set download(value: boolean) {
    this.downloadValue = value;
    this.updateRouteTree();
  }
  get download(): boolean { return this.downloadValue; }

  private hrefValue = '';
  private targetValue = '';
  private downloadValue = false;
  private parsedRoute: UrlTree | null = null;

  @HostBinding('class.link-host--resource')
  get isResourceHost(): boolean { return this.variant === 'resource'; }

  @HostBinding('class.link-host--skip')
  get isSkipHost(): boolean { return this.variant === 'skip'; }

  constructor(private readonly router: Router, @Optional() private readonly location: Location | null = null) {}

  get resolvedHref(): string { return resolveBigsoLinkHref(this.hrefValue, this.location?.path(true) ?? this.router.url); }

  onClick(event: MouseEvent): void {
    const routeTree = this.routeTree;
    if (!shouldHandleBigsoLinkClick(event, routeTree !== null) || !routeTree) return;
    event.preventDefault();
    void this.router.navigateByUrl(routeTree);
  }

  private updateRouteTree(): void {
    const internal = isInternalBigsoLink(this.hrefValue, this.targetValue, this.downloadValue);
    this.parsedRoute = internal ? this.router.parseUrl(this.hrefValue) : null;
  }

  get routeTree(): UrlTree | null { return this.parsedRoute; }
}
