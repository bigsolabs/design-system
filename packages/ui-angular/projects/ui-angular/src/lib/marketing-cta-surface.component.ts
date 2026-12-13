import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'bigso-marketing-cta-surface',
  standalone: true,
  template: '<ng-content />',
  styles: `:host { position: relative; isolation: isolate; display: flex; min-height: 340px; align-items: center; overflow: hidden; padding: 55px clamp(30px, 7vw, 88px); border-radius: var(--radius-xxl); color: var(--color-brand-marketing-cta-foreground); background: var(--color-brand-marketing-cta-surface); } :host::before { content: ""; position: absolute; z-index: -1; inset: 0; background: radial-gradient(ellipse at 82% 30%, var(--color-brand-marketing-cta-glow), transparent 44%), linear-gradient(110deg, var(--color-brand-marketing-cta-surface), var(--color-brand-marketing-cta-gradient-end)); } @media (max-width: 700px) { :host { min-height: 335px; padding: 36px 25px; border-radius: var(--radius-xl); } }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BigsoMarketingCtaSurfaceComponent {}
