import { Component, signal } from '@angular/core';
import { BigsoBadgeComponent, BigsoNoticeComponent, BigsoButtonComponent, HlmCardImports, BigsoMaiaCardImports } from '@bigso/ui';
@Component({selector:'starter-admin',imports:[BigsoBadgeComponent,BigsoNoticeComponent,BigsoButtonComponent,HlmCardImports,BigsoMaiaCardImports],template:`
<main class="mx-auto grid max-w-3xl gap-5 p-6"><h1 class="text-2xl font-semibold">Tarjetas y feedback Luma</h1>
<section hlmCard data-sample="full"><header hlmCardHeader><h2 hlmCardTitle>Tarjeta completa</h2><p hlmCardDescription>Descripción de muestra.</p></header><div hlmCardContent>Contenido del cliente.</div><footer hlmCardFooter><bigso-button (click)="count.set(count()+1)">Revisar tarjeta</bigso-button></footer></section>
<section hlmCard data-sample="body"><div hlmCardContent>Tarjeta de contenido sin encabezado ni pie.</div></section>
<div class="flex flex-wrap gap-3">@for(tone of tones;track tone) { <bigso-badge [tone]="tone">{{ names[tone] }}</bigso-badge> }</div>
<bigso-notice tone="info" title="Información" announcement="off">Aviso informativo estático.</bigso-notice>
<bigso-notice tone="success" title="Éxito">El registro está actualizado.</bigso-notice>
<bigso-notice tone="warning" title="Advertencia">Revisa los datos antes de continuar.</bigso-notice>
<bigso-notice tone="error" title="Error" [action]="true">No se pudo completar el ejemplo.<bigso-button bigsoNoticeAction variant="ghost" (click)="retried.set(true)">Reintentar</bigso-button></bigso-notice>
<p role="status">{{ retried() ? 'Reintento completado.' : 'Revisiones de tarjeta: '+ count() }}</p></main>`})
export class Surfaces { readonly tones=['neutral','success','warning','error'] as const;readonly names={neutral:'Neutral',success:'Éxito',warning:'Advertencia',error:'Error'};readonly count=signal(0);readonly retried=signal(false); }
