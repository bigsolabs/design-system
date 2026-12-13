import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** L01: Shell persistente. Alias público del layout administrativo existente; conserva API y comportamiento. */
export { BigsoAdminLayoutComponent as BigsoApplicationShellComponent } from '../admin-layout/admin-layout.component';

@Component({selector:'bigso-dashboard-layout',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,template:`
<section role="region" class="mx-auto grid w-full max-w-screen-2xl min-w-0 gap-6 p-4 md:p-6" [attr.aria-label]="label()">
  <header class="grid min-w-0 gap-3"><ng-content select="[bigsoLayoutHeader]" /></header>
  <section class="grid min-w-0 gap-4" aria-label="Indicadores"><ng-content select="[bigsoDashboardMetrics]" /></section>
  <section class="grid min-w-0 gap-4" aria-label="Reportes"><ng-content select="[bigsoDashboardReports]" /></section>
  <ng-content select="[bigsoLayoutContent]" />
</section>`})
export class BigsoDashboardLayoutComponent { readonly label=input('Panel de indicadores'); }

@Component({selector:'bigso-collection-layout',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,template:`
<section role="region" class="mx-auto grid w-full max-w-screen-2xl min-w-0 gap-5 p-4 md:p-6" [attr.aria-label]="label()">
  <header class="grid min-w-0 gap-3"><ng-content select="[bigsoLayoutHeader]" /></header>
  <section class="grid min-w-0 gap-4" aria-label="Búsqueda y filtros"><ng-content select="[bigsoCollectionFilters]" /></section>
  <section class="grid min-w-0 gap-4" aria-label="Resultados de la colección"><ng-content select="[bigsoCollectionResults]" /></section>
  <ng-content select="[bigsoLayoutContent]" />
</section>`})
export class BigsoCollectionLayoutComponent { readonly label=input('Colección'); }

@Component({selector:'bigso-entity-detail-layout',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,template:`
<section role="region" class="mx-auto grid w-full max-w-screen-xl min-w-0 gap-6 p-4 md:p-6" [attr.aria-label]="label()">
  <header class="grid min-w-0 gap-3"><ng-content select="[bigsoLayoutHeader]" /></header>
  <section class="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,.6fr)]" aria-label="Detalle de la entidad">
    <div class="grid min-w-0 content-start gap-5"><ng-content select="[bigsoEntitySections]" /></div>
    <aside class="grid min-w-0 content-start gap-5"><ng-content select="[bigsoEntityAside]" /></aside>
  </section>
  <ng-content select="[bigsoLayoutContent]" />
</section>`})
export class BigsoEntityDetailLayoutComponent { readonly label=input('Detalle de entidad'); }

@Component({selector:'bigso-master-detail-layout',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,template:`
<section role="region" class="mx-auto grid w-full max-w-screen-2xl min-w-0 gap-4 p-4 md:p-6" [attr.aria-label]="label()">
  <header class="grid min-w-0 gap-3"><ng-content select="[bigsoLayoutHeader]" /></header>
  <div class="grid min-w-0 gap-4 lg:grid-cols-[minmax(16rem,.38fr)_minmax(0,1fr)]">
    <nav class="grid min-w-0 content-start gap-3" [attr.aria-label]="listLabel()"><ng-content select="[bigsoMasterList]" /></nav>
    <section class="grid min-w-0 content-start gap-4" [attr.aria-label]="detailLabel()"><ng-content select="[bigsoMasterDetail]" /></section>
  </div>
</section>`})
export class BigsoMasterDetailLayoutComponent { readonly label=input('Lista y detalle'); readonly listLabel=input('Elementos'); readonly detailLabel=input('Detalle del elemento seleccionado'); }

@Component({selector:'bigso-settings-layout',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,template:`
<section role="region" class="mx-auto grid w-full max-w-screen-xl min-w-0 gap-6 p-4 md:p-6" [attr.aria-label]="label()">
  <header class="grid min-w-0 gap-3"><ng-content select="[bigsoLayoutHeader]" /></header>
  <div class="grid min-w-0 gap-5 md:grid-cols-[minmax(12rem,.3fr)_minmax(0,1fr)]">
    <nav class="grid min-w-0 content-start gap-2" [attr.aria-label]="sectionsLabel()"><ng-content select="[bigsoSettingsNavigation]" /></nav>
    <section class="grid min-w-0 content-start gap-5" aria-label="Configuración seleccionada"><ng-content select="[bigsoSettingsSection]" /></section>
  </div>
</section>`})
export class BigsoSettingsLayoutComponent { readonly label=input('Configuración'); readonly sectionsLabel=input('Secciones de configuración'); }

@Component({selector:'bigso-authentication-layout',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,template:`
<section role="region" class="grid min-h-dvh min-w-0 place-items-center bg-background px-4 py-8" [attr.aria-label]="label()">
  <div class="grid w-full max-w-md min-w-0 justify-items-center gap-6">
    <header class="grid justify-items-center gap-3 text-center"><ng-content select="[bigsoAuthBrand]" /></header>
    <section class="w-full min-w-0" aria-label="Acceso"><ng-content select="[bigsoAuthForm]" /></section>
    <footer class="grid justify-items-center gap-3 text-center"><ng-content select="[bigsoAuthFooter]" /></footer>
  </div>
</section>`})
export class BigsoAuthenticationLayoutComponent { readonly label=input('Acceso a la aplicación'); }

@Component({selector:'bigso-wizard-layout',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,template:`
<section role="region" class="mx-auto grid w-full max-w-3xl min-w-0 gap-6 p-4 md:p-8" [attr.aria-label]="label()">
  <header class="grid min-w-0 gap-3"><ng-content select="[bigsoLayoutHeader]" /></header>
  <nav class="grid min-w-0" [attr.aria-label]="stepsLabel()"><ng-content select="[bigsoWizardProgress]" /></nav>
  <section class="grid min-w-0 gap-5" aria-label="Paso actual"><ng-content select="[bigsoWizardStep]" /></section>
  <footer class="flex flex-wrap items-center justify-between gap-3"><ng-content select="[bigsoWizardActions]" /></footer>
</section>`})
export class BigsoWizardLayoutComponent { readonly label=input('Proceso paso a paso'); readonly stepsLabel=input('Progreso del proceso'); }

@Component({selector:'bigso-workspace-layout',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,template:`
<section role="region" class="mx-auto grid w-full max-w-screen-2xl min-w-0 gap-4 p-4 md:p-6" [attr.aria-label]="label()">
  <header class="flex min-w-0 flex-wrap items-center justify-between gap-3"><ng-content select="[bigsoWorkspaceHeader]" /></header>
  <nav class="flex min-w-0 flex-wrap items-center gap-2" aria-label="Herramientas del espacio"><ng-content select="[bigsoWorkspaceToolbar]" /></nav>
  <div class="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(16rem,.3fr)]">
    <section class="grid min-w-0 content-start" aria-label="Área de trabajo"><ng-content select="[bigsoWorkspaceCanvas]" /></section>
    <aside class="grid min-w-0 content-start gap-4" aria-label="Panel contextual"><ng-content select="[bigsoWorkspaceContext]" /></aside>
  </div>
</section>`})
export class BigsoWorkspaceLayoutComponent { readonly label=input('Espacio de trabajo'); }

@Component({selector:'bigso-documentation-layout',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,template:`
<section role="region" class="mx-auto grid w-full max-w-screen-2xl min-w-0 gap-5 p-4 md:grid-cols-[minmax(12rem,.28fr)_minmax(0,1fr)] md:p-6" [attr.aria-label]="label()">
  <nav class="grid min-w-0 content-start gap-3" [attr.aria-label]="navigationLabel()"><ng-content select="[bigsoDocumentationNavigation]" /></nav>
  <article class="grid min-w-0 content-start gap-5"><header class="grid gap-3"><ng-content select="[bigsoLayoutHeader]" /></header><section class="grid min-w-0 gap-4"><ng-content select="[bigsoDocumentationContent]" /></section><nav class="flex flex-wrap justify-between gap-3" aria-label="Páginas relacionadas"><ng-content select="[bigsoDocumentationPager]" /></nav></article>
</section>`})
export class BigsoDocumentationLayoutComponent { readonly label=input('Documentación'); readonly navigationLabel=input('Índice de documentación'); }

@Component({selector:'bigso-marketing-layout',standalone:true,changeDetection:ChangeDetectionStrategy.OnPush,template:`
<div class="min-h-dvh min-w-0 bg-background text-foreground" [attr.aria-label]="label()">
  <header class="border-b border-border"><div class="mx-auto flex w-full max-w-screen-2xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6"><ng-content select="[bigsoMarketingHeader]" /></div></header>
  <section role="region" aria-label="Contenido de marketing" class="mx-auto grid w-full max-w-screen-2xl min-w-0 gap-8 px-4 py-8 md:gap-12 md:px-6 md:py-12"><section class="grid min-w-0 gap-8" aria-label="Contenido público"><ng-content select="[bigsoMarketingContent]" /></section><footer class="grid min-w-0 gap-4 border-t border-border pt-6"><ng-content select="[bigsoMarketingFooter]" /></footer></section>
</div>`})
export class BigsoMarketingLayoutComponent { readonly label=input('Experiencia pública'); }
