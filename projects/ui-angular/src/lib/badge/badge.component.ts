import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { HlmBadge } from '../spartan/badge/index';
export type BigsoBadgeTone = 'neutral' | 'success' | 'warning' | 'error';
@Component({selector:'bigso-badge',standalone:true,imports:[HlmBadge],template:'<span hlmBadge variant="outline" class="badge" [attr.data-tone]="tone"><ng-content /></span>',styleUrl:'./badge.component.css',changeDetection:ChangeDetectionStrategy.OnPush})
export class BigsoBadgeComponent { @Input() tone: BigsoBadgeTone = 'neutral'; }
