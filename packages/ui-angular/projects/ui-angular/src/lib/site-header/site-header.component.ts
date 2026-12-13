import { AfterViewInit, Component, ElementRef, HostBinding, HostListener, Input, OnInit, ViewChild, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { getBigsoSiteHeaderMobileNavLabel } from './site-header.utils';

export interface BigsoSiteHeaderLink { label: string; href: string; routerLink?: boolean; }
export interface BigsoSiteHeaderAction { label: string; href: string; icon?: string; routerLink?: boolean; download?: boolean; }
export interface BigsoSiteHeaderConfig {
  variant: 'landing' | 'design-system'; brandSrc: string; brandAlt: string; brandWidth: number; brandHeight: number;
  brandCaption?: string; brandLink?: string; navLabel: string; links: BigsoSiteHeaderLink[]; action: BigsoSiteHeaderAction;
  minCompactWidth?: number; maxCompactWidth?: number; collapseOnScroll?: boolean;
}

@Component({
  selector: 'bigso-site-header', standalone: true, imports: [RouterLink],
  templateUrl: './site-header.component.html', styleUrl: './site-header.component.css',
})
export class BigsoSiteHeaderComponent implements OnInit, AfterViewInit {
  @Input({ required: true }) config!: BigsoSiteHeaderConfig;
  @HostBinding('class.is-scrolled') isScrolled = false;
  @HostBinding('class.header-host--landing') get landingHostClass(): boolean { return this.config?.variant === 'landing'; }
  @HostBinding('class.header-host--design-system') get designSystemHostClass(): boolean { return this.config?.variant === 'design-system'; }
  @HostBinding('style.--header-compact-width') get compactWidthStyle(): string { return `${this.compactWidth}px`; }
  @HostBinding('style.--header-brand-width') get brandWidthStyle(): string { return `${this.config?.brandWidth || 168}px`; }
  @ViewChild('mobileMenu') private mobileMenu?: ElementRef<HTMLDetailsElement>;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  compactWidth = 900;
  mobileNavOpen = false;
  private resizeFrame = 0;
  get mobileNavLabel(): string { return getBigsoSiteHeaderMobileNavLabel(this.mobileNavOpen); }
  ngOnInit(): void { this.updateScrollState(); }
  ngAfterViewInit(): void { if (typeof window === 'undefined') return; window.requestAnimationFrame(() => { this.compactWidth = this.measureCompactWidth(); this.updateScrollState(); }); }
  @HostListener('window:scroll') onWindowScroll(): void { this.updateScrollState(); }
  @HostListener('window:resize') onWindowResize(): void {
    if (typeof window === 'undefined') return;
    if (this.resizeFrame) window.cancelAnimationFrame(this.resizeFrame);
    this.resizeFrame = window.requestAnimationFrame(() => { this.compactWidth = this.measureCompactWidth(); this.resizeFrame = 0; });
  }
  private updateScrollState(): void {
    if (typeof window === 'undefined' || this.config?.collapseOnScroll === false) return;
    const nextState = this.isScrolled ? window.scrollY > 24 : window.scrollY >= 72;
    if (nextState === this.isScrolled) return;
    if (nextState) this.compactWidth = this.measureCompactWidth();
    this.isScrolled = nextState;
  }
  closeMobileNav(): void { if (this.mobileMenu) this.mobileMenu.nativeElement.open = false; this.mobileNavOpen = false; }
  onMobileNavToggle(event: Event): void { this.mobileNavOpen = (event.currentTarget as HTMLDetailsElement).open; }
  private measureCompactWidth(): number {
    if (typeof window === 'undefined' || typeof document === 'undefined') return 900;
    const header = this.host.nativeElement.querySelector<HTMLElement>('.site-header, .ds-header');
    if (!header?.parentElement) return 900;
    const probe = header.cloneNode(true) as HTMLElement;
    probe.inert = true; probe.setAttribute('aria-hidden', 'true');
    probe.classList.add('is-scrolled');
    const important = (element: HTMLElement, property: string, value: string) => element.style.setProperty(property, value, 'important');
    important(probe, 'position', 'absolute'); important(probe, 'left', '-10000px'); important(probe, 'top', '0');
    important(probe, 'width', 'max-content'); important(probe, 'min-width', '0'); important(probe, 'max-width', 'none');
    important(probe, 'margin', '0'); important(probe, 'transition', 'none');
    probe.querySelectorAll<HTMLElement>('*').forEach((element) => important(element, 'transition', 'none'));
    header.parentElement.appendChild(probe); const contentWidth = probe.getBoundingClientRect().width; probe.remove();
    const viewportWidth = window.innerWidth;
    let minimum: number, maximum: number;
    if (viewportWidth <= 720) { maximum = Math.max(0, viewportWidth - 40); minimum = Math.min(320, maximum); }
    else if (viewportWidth <= 960) { maximum = Math.max(0, viewportWidth - 64); minimum = Math.min(660, maximum); }
    else { maximum = Math.min(this.config.maxCompactWidth ?? 995, Math.max(0, viewportWidth - 80)); minimum = Math.min(this.config.minCompactWidth ?? 900, maximum); }
    return Math.max(minimum, Math.min(contentWidth, maximum));
  }
}
