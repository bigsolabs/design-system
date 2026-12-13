import { Component, signal } from '@angular/core';
import {
  BigsoAccordionImports,
  BigsoCarouselImports,
  BigsoProgressImports,
  BigsoSeriesChartComponent,
  BigsoTabsImports,
  HlmButtonGroupImports,
  HlmButtonImports,
  HlmSpinnerImports,
  type BigsoChartPoint,
} from '@bigso/ui';

@Component({
  selector: 'starter-admin',
  imports: [
    BigsoAccordionImports,
    BigsoCarouselImports,
    BigsoProgressImports,
    BigsoSeriesChartComponent,
    BigsoTabsImports,
    HlmButtonGroupImports,
    HlmButtonImports,
    HlmSpinnerImports,
  ],
  template: `
    <main class="mx-auto grid w-full min-w-0 max-w-5xl gap-6 p-4 sm:p-6">
      <header>
        <p class="text-xs font-semibold tracking-widest text-muted-foreground">SPARTAN · BRAIN + HELM LUMA</p>
        <h1 class="mt-2 text-3xl font-semibold">Componentes Spartan disponibles</h1>
        <p class="mt-2 max-w-3xl text-muted-foreground">Fichas de los componentes que el API público de @bigso/ui exporta en el baseline actual.</p>
        <div class="mt-3 flex flex-wrap gap-3"><a class="inline-flex min-h-11 items-center text-primary underline underline-offset-4" href="./?demo=runbook">Volver al catálogo</a><button hlmBtn variant="outline" type="button" class="min-h-11" (click)="toggleTheme()">Cambiar tema</button></div>
      </header>

      <section class="grid min-w-0 gap-4 rounded-xl border border-border bg-card p-4" aria-labelledby="accordion-title">
        <div><h2 id="accordion-title" class="text-xl font-semibold">Accordion</h2><p class="text-sm text-muted-foreground">Disclosure con activación por teclado y estado anunciado por Spartan Brain.</p></div>
        <div hlmAccordion type="single" class="w-full">
          <div hlmAccordionItem value="foundations">
            <hlm-accordion-trigger>Foundations de Bigso</hlm-accordion-trigger>
            <hlm-accordion-content><p class="px-4 pb-4 text-sm">La paleta y los roles semánticos vienen de los tokens corporativos; Luma aporta la estructura y los estilos de Spartan.</p></hlm-accordion-content>
          </div>
          <div hlmAccordionItem value="api">
            <hlm-accordion-trigger>Comportamiento Brain</hlm-accordion-trigger>
            <hlm-accordion-content><p class="px-4 pb-4 text-sm">Usa Enter o Espacio para abrir o cerrar una sección.</p></hlm-accordion-content>
          </div>
          <div hlmAccordionItem value="unavailable" [disabled]="true">
            <hlm-accordion-trigger>Sección deshabilitada</hlm-accordion-trigger>
            <hlm-accordion-content><p class="px-4 pb-4 text-sm">Esta sección no está disponible en el ejemplo.</p></hlm-accordion-content>
          </div>
        </div>
      </section>

      <section class="grid min-w-0 gap-4 rounded-xl border border-border bg-card p-4" aria-labelledby="button-group-title">
        <div><h2 id="button-group-title" class="text-xl font-semibold">Button Group</h2><p class="text-sm text-muted-foreground">Agrupa acciones relacionadas y conserva nombres explícitos.</p></div>
        <div hlmButtonGroup aria-label="Navegación entre registros" class="max-w-full flex-wrap">
          <button hlmBtn variant="outline" type="button" (click)="message.set('Registro anterior')">Anterior</button>
          <span hlmButtonGroupText>2 de 8</span>
          <button hlmBtn variant="outline" type="button" (click)="message.set('Registro siguiente')">Siguiente</button>
          <button hlmBtn variant="ghost" type="button" [disabled]="true">Deshabilitado</button>
        </div>
        <p role="status" aria-live="polite" class="text-sm">{{ message() }}</p>
      </section>

      <section class="grid min-w-0 gap-4 rounded-xl border border-border bg-card p-4" aria-labelledby="carousel-title">
        <div><h2 id="carousel-title" class="text-xl font-semibold">Carousel</h2><p class="text-sm text-muted-foreground">Prueba los controles con teclado, puntero o gestos táctiles. El carrusel anuncia la posición.</p></div>
        <hlm-carousel aria-label="Guías de diseño" class="block w-full min-w-0 max-w-full px-16">
          <div hlmCarouselContent class="min-w-0">
            @for (slide of slides; track slide.title) {
              <div hlmCarouselItem>
                <article class="grid min-h-48 min-w-0 content-center gap-2 break-words rounded-lg border border-border bg-muted p-6">
                  <h3 class="text-lg font-semibold">{{ slide.title }}</h3><p>{{ slide.description }}</p>
                </article>
              </div>
            }
          </div>
          <div class="mt-3 flex items-center justify-between gap-3">
            <button hlm-carousel-previous type="button" class="!start-2" aria-label="Diapositiva anterior">Anterior</button>
            <hlm-carousel-slide-display />
            <button hlm-carousel-next type="button" class="!end-2" aria-label="Diapositiva siguiente">Siguiente</button>
          </div>
        </hlm-carousel>
      </section>

      <section class="grid min-w-0 gap-4 rounded-xl border border-border bg-card p-4" aria-labelledby="chart-title">
        <div><h2 id="chart-title" class="text-xl font-semibold">Chart</h2><p class="text-sm text-muted-foreground">La gráfica se complementa con los valores en texto para ofrecer una alternativa no visual.</p></div>
        <div class="grid gap-6 lg:grid-cols-2"><bigso-series-chart label="Clientes por mes · barras" [points]="chartPoints" kind="bar" /><bigso-series-chart label="Clientes por mes · línea" [points]="chartPoints" kind="line" /></div>
      </section>

      <section class="grid min-w-0 gap-4 rounded-xl border border-border bg-card p-4" aria-labelledby="progress-title">
        <div><h2 id="progress-title" class="text-xl font-semibold">Progress</h2><p class="text-sm text-muted-foreground">Progreso determinado asociado a una carga local de ejemplo.</p></div>
        <label for="demo-progress" class="text-sm font-medium">Importación de clientes: {{ progress() }}%</label>
        <hlm-progress id="demo-progress" [value]="progress()" [max]="100" aria-labelledby="progress-title">
          <hlm-progress-indicator />
        </hlm-progress>
        <div class="flex flex-wrap gap-2" aria-label="Estados de progreso"><button hlmBtn variant="outline" class="min-h-11" type="button" (click)="progress.set(0)">0%</button><button hlmBtn variant="outline" class="min-h-11" type="button" (click)="progress.set(68)">68%</button><button hlmBtn variant="outline" class="min-h-11" type="button" (click)="progress.set(100)">100%</button></div>
      </section>

      <section class="grid min-w-0 gap-4 rounded-xl border border-border bg-card p-4" aria-labelledby="spinner-title">
        <div><h2 id="spinner-title" class="text-xl font-semibold">Spinner</h2><p class="text-sm text-muted-foreground">Indicador de espera con nombre accesible y movimiento reducido respetado.</p></div>
        <div class="flex flex-wrap items-center gap-6"><span class="flex items-center gap-2"><hlm-spinner aria-label="Cargando clientes" /> Pequeño</span><span class="flex items-center gap-2"><hlm-spinner class="!text-2xl" aria-label="Procesando informe" /> Grande</span></div>
      </section>

      <section class="grid min-w-0 gap-4 rounded-xl border border-border bg-card p-4" aria-labelledby="tabs-title">
        <div><h2 id="tabs-title" class="text-xl font-semibold">Tabs</h2><p class="text-sm text-muted-foreground">Usa flechas para cambiar de pestaña y Tab para entrar o salir del panel.</p></div>
        <div hlmTabs tab="overview">
          <div hlmTabsList aria-label="Secciones de ejemplo">
            <button hlmTabsTrigger="overview" class="min-h-11">Resumen</button>
            <button hlmTabsTrigger="activity" class="min-h-11">Actividad</button>
            <button hlmTabsTrigger="settings" class="min-h-11" [disabled]="true">Configuración (inactiva)</button>
          </div>
          <section hlmTabsContent="overview" class="rounded-md border border-border p-4">Datos generales del ejemplo.</section>
          <section hlmTabsContent="activity" class="rounded-md border border-border p-4">Actividad reciente de muestra.</section>
          <section hlmTabsContent="settings" class="rounded-md border border-border p-4">Preferencias de la demostración.</section>
        </div>
      </section>
    </main>
  `,
})
export class SpartanExamples {
  readonly message = signal('Elige una acción para probar el grupo.');
  readonly progress = signal(68);
  readonly slides = [
    { title: 'Foundations', description: 'Tokens y decisiones visuales corporativas.' },
    { title: 'Components', description: 'Primitivas Spartan con estilos Luma y color Bigso.' },
    { title: 'Compositions', description: 'Composiciones que luego formarán Blocks y Layouts.' },
  ];
  readonly chartPoints: readonly BigsoChartPoint[] = [
    { label: 'Ene', value: 18 }, { label: 'Feb', value: 25 }, { label: 'Mar', value: 21 },
    { label: 'Abr', value: 32 }, { label: 'May', value: 28 }, { label: 'Jun', value: 38 },
  ];
  toggleTheme(): void {
    const root = document.documentElement;
    const dark = root.classList.contains('dark');
    root.classList.toggle('dark', !dark);
    root.classList.toggle('light', dark);
    localStorage.setItem('bigso-theme', dark ? 'light' : 'dark');
  }
}
