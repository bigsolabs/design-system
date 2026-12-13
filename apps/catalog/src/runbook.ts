import { NgComponentOutlet } from '@angular/common';
import { Component, DestroyRef, Type, computed, inject, signal } from '@angular/core';
import { SpartanRunbookComponent, SpartanRunbookExample, spartanRunbookComponents } from './runbook/spartan-catalog.generated';

type ApiParameter = { name: string; type?: string; description?: string; defaultValue?: string; required?: boolean };
type ApiDefinition = { file?: string; selector?: string; exportAs?: string; inputs?: ApiParameter[]; outputs?: ApiParameter[]; models?: ApiParameter[] };
type ApiGroup = { name: 'Brain' | 'Helm'; definitions: Array<{ name: string; details: ApiDefinition }> };
type ComponentSnippets = Record<string, string>;

@Component({
  selector: 'starter-admin',
  imports: [NgComponentOutlet],
  styleUrl: './runbook.css',
  template: `
    <div class="runbook-app">
      <header class="runbook-topbar">
        <a class="brand-lockup" href="./?demo=runbook" (click)="showCatalog($event)" aria-label="BIGSO UI, catálogo de componentes">
          <span class="brand-mark" aria-hidden="true">B</span>
          <span class="brand-name">BIGSO <span>UI</span></span>
        </a>
        <div class="topbar-context">
          <span class="topbar-separator" aria-hidden="true"></span>
          <span>Catálogo de componentes</span>
          <span class="version-pill">Spartan 1.11.2 · Luma</span>
        </div>
        <a class="blocks-runbook-link" href="./?demo=blocks">Explorar Blocks <span aria-hidden="true">→</span></a>
        <a class="blocks-runbook-link" href="./?demo=layouts">Explorar Layouts <span aria-hidden="true">→</span></a>
        <button class="theme-toggle" type="button" (click)="toggleTheme()" [attr.aria-label]="isDark() ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'">
          <span aria-hidden="true">{{ isDark() ? '☼' : '◐' }}</span><span>{{ isDark() ? 'Claro' : 'Oscuro' }}</span>
        </button>
      </header>

      <div class="runbook-body">
        <aside class="runbook-sidebar" aria-label="Navegación del catálogo">
          <div class="sidebar-desktop">
            <div class="sidebar-heading"><span class="sidebar-kicker">EXPLORAR</span><span class="sidebar-count">{{ filteredComponents().length }} / 65</span></div>
            <label class="search-field">
              <span class="search-icon" aria-hidden="true">⌕</span><span class="visually-hidden">Buscar componente</span>
              <input type="search" [value]="query()" (input)="query.set($any($event.target).value)" placeholder="Buscar componente…" />
              <kbd>⌘ K</kbd>
            </label>
            <nav class="component-navigation">
              @for (group of groupedComponents(); track group.name) {
                <section class="navigation-group" [attr.aria-labelledby]="'nav-' + slug(group.name)">
                  <h2 [id]="'nav-' + slug(group.name)">{{ group.name }}</h2>
                  @for (item of group.items; track item.slug) {
                    <button type="button" class="navigation-item" [class.is-current]="selected()?.slug === item.slug" (click)="selectComponent(item.slug)">
                      <span>{{ item.label }}</span><span class="navigation-count">{{ item.examples.length }}</span>
                    </button>
                  }
                </section>
              }
            </nav>
          </div>
          <details class="sidebar-mobile">
            <summary>{{ selected()?.label ?? '65 componentes Spartan' }} <span aria-hidden="true">⌄</span></summary>
            <label class="search-field">
              <span class="search-icon" aria-hidden="true">⌕</span><span class="visually-hidden">Buscar componente</span>
              <input type="search" [value]="query()" (input)="query.set($any($event.target).value)" placeholder="Buscar componente…" />
            </label>
            <nav class="mobile-component-list" aria-label="Componentes">
              @for (item of filteredComponents(); track item.slug) {
                <button type="button" class="navigation-item" [class.is-current]="selected()?.slug === item.slug" (click)="selectComponent(item.slug)">
                  <span>{{ item.label }}</span><span class="navigation-count">{{ item.examples.length }}</span>
                </button>
              }
            </nav>
          </details>
          <div class="sidebar-footer"><span class="status-dot" aria-hidden="true"></span><span>Catálogo completo de Spartan</span></div>
        </aside>

        <main class="runbook-main">
          @if (!selected()) {
            <section class="catalog-home" aria-labelledby="catalog-title">
              <div class="breadcrumbs"><span>BIGSO UI</span><span aria-hidden="true">/</span><span>Componentes</span></div>
              <div class="catalog-hero">
                <p class="eyebrow">FUNDAMENTOS BIGSO · SPARTAN HELM + BRAIN</p>
                <h1 id="catalog-title">Componentes</h1>
                <p class="hero-copy">Explora las implementaciones oficiales de Spartan con estilo Luma y los tokens corporativos de BIGSO. Cada ficha reúne demostraciones interactivas, ejemplos de uso y contratos de API.</p>
                <div class="catalog-metrics">
                  <div><strong>65</strong><span>componentes</span></div><div><strong>{{ totalExamples }}</strong><span>demostraciones</span></div><div><strong>2</strong><span>temas compatibles</span></div>
                </div>
              </div>
              <div class="catalog-section-heading">
                <div><p class="eyebrow">CATÁLOGO OFICIAL</p><h2>Explora por componente</h2></div><span>{{ filteredComponents().length }} resultados</span>
              </div>
              @for (group of groupedComponents(); track group.name) {
                <section class="catalog-group" [attr.aria-labelledby]="'catalog-' + slug(group.name)">
                  <h3 [id]="'catalog-' + slug(group.name)">{{ group.name }}</h3>
                  <div class="component-grid">
                    @for (item of group.items; track item.slug) {
                      <button type="button" class="component-card" (click)="selectComponent(item.slug)">
                        <span class="component-card-top"><span class="component-symbol" aria-hidden="true">{{ item.label.slice(0, 1) }}</span><span class="component-card-count">{{ item.examples.length }} demos</span></span>
                        <span class="component-card-title">{{ item.label }}</span>
                        <span class="component-card-description">{{ item.description }}</span>
                        <span class="component-card-link">Ver componente <span aria-hidden="true">↗</span></span>
                      </button>
                    }
                  </div>
                </section>
              }
              @if (filteredComponents().length === 0) {
                <div class="no-results"><h2>No hay resultados</h2><p>Prueba con otro nombre de componente.</p></div>
              }
            </section>
          } @else {
            <article class="component-detail" aria-labelledby="component-title">
              <div class="breadcrumbs"><button type="button" (click)="backToCatalog()">Componentes</button><span aria-hidden="true">/</span><span>{{ selected()!.label }}</span></div>
              <header class="component-heading">
                <p class="eyebrow">{{ selected()!.group }} · SPARTAN / LUMA</p><h1 id="component-title">{{ selected()!.label }}</h1>
                <p class="component-description">{{ selected()!.description }}</p>
                <div class="component-heading-meta">
                  <span class="meta-pill">{{ selected()!.examples.length }} demostraciones</span><span class="meta-pill">Brain · comportamiento</span><span class="meta-pill">Helm · presentación</span>
                  <a [href]="selected()!.officialUrl" target="_blank" rel="noreferrer">Documentación oficial <span aria-hidden="true">↗</span></a>
                </div>
              </header>

              @if (selected()!.examples.length === 0) {
                <section class="demo-unavailable" aria-labelledby="demo-unavailable-heading">
                  <h2 id="demo-unavailable-heading">Ficha documentada</h2>
                  <p>La API y la documentación oficial están disponibles. La demostración interactiva no se incluye en esta combinación de Spartan.</p>
                </section>
              } @else {
              <section class="demo-section" aria-labelledby="demo-heading">
                <div class="section-heading">
                  <div><p class="eyebrow">EJEMPLOS INTERACTIVOS</p><h2 id="demo-heading">Demostraciones</h2></div>
                  <a class="source-link" [href]="sourceUrl(selected()!)" target="_blank" rel="noreferrer">Ver fuentes en GitHub <span aria-hidden="true">↗</span></a>
                </div>
                <div class="example-tabs" role="tablist" aria-label="Variantes y estados">
                  @for (example of selected()!.examples; track example.id) {
                    <button type="button" role="tab" [attr.aria-selected]="selectedExample()?.id === example.id" [attr.tabindex]="selectedExample()?.id === example.id ? 0 : -1" (click)="selectExample(example)">{{ example.label }}</button>
                  }
                </div>
                <div class="demo-frame" role="tabpanel" aria-label="Vista previa de la demostración seleccionada">
                  @if (loadingDemo()) { <div class="demo-loading" role="status"><span class="loading-indicator" aria-hidden="true"></span><span>Cargando demostración…</span></div> }
                  @else if (previewError()) { <div class="demo-error" role="alert">{{ previewError() }}</div> }
                  @else if (demoComponent()) { <ng-container *ngComponentOutlet="demoComponent()!" /> }
                </div>
                <div class="code-section">
                  <div class="code-section-heading">
                    <div><p class="eyebrow">CÓDIGO DE USO</p><h3>{{ selectedExample()?.label }}</h3></div>
                    <button type="button" class="copy-button" (click)="copyCode()" [disabled]="!currentCode()">{{ copied() ? 'Copiado' : 'Copiar' }}</button>
                  </div>
                  <pre><code>{{ currentCode() || 'Cargando ejemplo de uso…' }}</code></pre>
                </div>
              </section>
              }

              <section class="api-section" aria-labelledby="api-heading">
                <div class="section-heading"><div><p class="eyebrow">CONTRATO DEL COMPONENTE</p><h2 id="api-heading">API Spartan</h2></div><span class="api-version">Datos de Spartan 1.11.2</span></div>
                <p class="api-intro">Brain aporta el comportamiento accesible; Helm aporta la capa visual Luma. La API se conserva como la documenta Spartan.</p>
                @if (loadingApi()) { <p class="api-loading" role="status">Cargando API…</p> }
                @else if (apiGroups().length === 0) { <p class="api-empty">Spartan no publica una API individual para esta ficha; consulta los ejemplos de composición y la documentación oficial.</p> }
                @else {
                  @for (group of apiGroups(); track group.name) {
                    <section class="api-group" [attr.aria-labelledby]="'api-' + group.name">
                      <h3 [id]="'api-' + group.name">{{ group.name }} <span>{{ group.name === 'Brain' ? 'Comportamiento' : 'Presentación' }}</span></h3>
                      @for (definition of group.definitions; track definition.name) {
                        <div class="api-definition">
                          <div class="api-definition-heading">
                            <h4>{{ definition.name }}</h4>
                            @if (definition.details.selector) { <code>{{ definition.details.selector }}</code> }
                            @if (definition.details.exportAs) { <span>exportAs: {{ definition.details.exportAs }}</span> }
                          </div>
                          @if (definition.details.inputs?.length) {
                            <h5>Entradas</h5>
                            <div class="api-table-wrap"><table class="api-table"><thead><tr><th>Nombre</th><th>Tipo</th><th>Predeterminado</th><th>Requerido</th><th>Descripción</th></tr></thead><tbody>
                              @for (input of definition.details.inputs; track input.name) { <tr><th scope="row"><code>{{ input.name }}</code></th><td><code>{{ input.type || '—' }}</code></td><td><code>{{ input.defaultValue || '—' }}</code></td><td>{{ input.required ? 'Sí' : 'No' }}</td><td>{{ input.description || '—' }}</td></tr> }
                            </tbody></table></div>
                          }
                          @if (definition.details.outputs?.length) {
                            <h5>Salidas</h5><div class="api-table-wrap"><table class="api-table"><thead><tr><th>Nombre</th><th>Tipo</th><th>Descripción</th></tr></thead><tbody>
                              @for (output of definition.details.outputs; track output.name) { <tr><th scope="row"><code>{{ output.name }}</code></th><td><code>{{ output.type || '—' }}</code></td><td>{{ output.description || '—' }}</td></tr> }
                            </tbody></table></div>
                          }
                          @if (definition.details.models?.length) {
                            <h5>Modelos</h5><div class="api-table-wrap"><table class="api-table"><thead><tr><th>Nombre</th><th>Tipo</th><th>Descripción</th></tr></thead><tbody>
                              @for (model of definition.details.models; track model.name) { <tr><th scope="row"><code>{{ model.name }}</code></th><td><code>{{ model.type || '—' }}</code></td><td>{{ model.description || '—' }}</td></tr> }
                            </tbody></table></div>
                          }
                          @if (definition.details.file) { <a class="api-file-link" [href]="sourceFileUrl(definition.details.file)" target="_blank" rel="noreferrer">Ver archivo fuente <span aria-hidden="true">↗</span></a> }
                        </div>
                      }
                    </section>
                  }
                }
              </section>
              <footer class="component-footer"><button type="button" class="back-button" (click)="backToCatalog()">← Volver a componentes</button><a [href]="selected()!.officialUrl" target="_blank" rel="noreferrer">Abrir documentación de Spartan ↗</a></footer>
            </article>
          }
        </main>
      </div>
    </div>
  `,
})
export class Runbook {
  private readonly destroyRef = inject(DestroyRef);
  private readonly allComponents = spartanRunbookComponents;
  readonly query = signal('');
  readonly selected = signal<SpartanRunbookComponent | null>(null);
  readonly selectedExample = signal<SpartanRunbookExample | null>(null);
  readonly demoComponent = signal<Type<unknown> | null>(null);
  readonly currentCode = signal('');
  readonly apiGroups = signal<ApiGroup[]>([]);
  readonly loadingDemo = signal(false);
  readonly loadingApi = signal(false);
  readonly previewError = signal('');
  readonly copied = signal(false);
  readonly isDark = signal(false);
  private readonly snippets = signal<ComponentSnippets>({});
  readonly filteredComponents = computed(() => {
    const query = this.query().trim().toLocaleLowerCase();
    return this.allComponents.filter(item => !query || (item.label + ' ' + item.group + ' ' + item.description).toLocaleLowerCase().includes(query));
  });
  readonly groupedComponents = computed(() => {
    const items = this.filteredComponents();
    return [...new Set(items.map(item => item.group))].map(name => ({ name, items: items.filter(item => item.group === name) }));
  });
  readonly totalExamples = this.allComponents.reduce((total, item) => total + item.examples.length, 0);

  constructor() {
    const storedTheme = localStorage.getItem('bigso-theme');
    const dark = storedTheme === 'dark' || (storedTheme !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.classList.toggle('light', !dark);
    this.isDark.set(dark);
    this.readLocation();
    window.addEventListener('popstate', this.onPopState);
    this.destroyRef.onDestroy(() => window.removeEventListener('popstate', this.onPopState));
    document.title = this.selected() ? this.selected()!.label + ' · Componentes BIGSO UI' : 'Componentes · BIGSO UI';
  }

  private readonly onPopState = (): void => this.readLocation();

  private readLocation(): void {
    const slug = new URLSearchParams(window.location.search).get('component');
    const component = this.allComponents.find(item => item.slug === slug) ?? null;
    this.selected.set(component);
    if (component) void this.loadComponent(component);
  }

  readonly selectComponent = (slug: string): void => {
    const component = this.allComponents.find(item => item.slug === slug);
    if (!component) return;
    const url = new URL(window.location.href);
    url.searchParams.set('demo', 'runbook');
    url.searchParams.set('component', slug);
    window.history.pushState({}, '', url);
    this.selected.set(component);
    document.title = component.label + ' · Componentes BIGSO UI';
    void this.loadComponent(component);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  readonly showCatalog = (event?: Event): void => {
    event?.preventDefault();
    const url = new URL(window.location.href);
    url.searchParams.delete('component');
    url.searchParams.set('demo', 'runbook');
    window.history.pushState({}, '', url);
    this.selected.set(null);
    this.selectedExample.set(null);
    this.demoComponent.set(null);
    this.apiGroups.set([]);
    document.title = 'Componentes · BIGSO UI';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  readonly backToCatalog = (): void => this.showCatalog();

  private async loadComponent(component: SpartanRunbookComponent): Promise<void> {
    this.selectedExample.set(component.examples[0] ?? null);
    this.apiGroups.set([]);
    this.snippets.set({});
    this.loadingApi.set(true);
    this.previewError.set('');
    await Promise.all([this.loadApi(component), this.loadSnippets(component)]);
    if (component.examples[0]) await this.loadExample(component.examples[0]);
  }

  private async loadApi(component: SpartanRunbookComponent): Promise<void> {
    try {
      const response = await fetch('spartan-data/ui-api/' + component.slug + '.json');
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json() as Record<string, { brain?: Record<string, ApiDefinition>; helm?: Record<string, ApiDefinition> }>;
      const componentData = data[component.slug];
      this.apiGroups.set((['brain', 'helm'] as const).flatMap(key => {
        const definitions = Object.entries(componentData?.[key] ?? {}).map(([name, details]) => ({ name, details }));
        return definitions.length ? [{ name: key === 'brain' ? 'Brain' as const : 'Helm' as const, definitions }] : [];
      }));
    } catch {
      this.apiGroups.set([]);
    } finally {
      this.loadingApi.set(false);
    }
  }

  private async loadSnippets(component: SpartanRunbookComponent): Promise<void> {
    try {
      const response = await fetch('spartan-data/primitives-snippets/' + component.slug + '.json');
      if (!response.ok) return;
      const data = await response.json() as Record<string, ComponentSnippets>;
      this.snippets.set(data[component.slug] ?? {});
      const example = this.selectedExample();
      if (example) this.updateCode(example);
    } catch {
      this.snippets.set({});
    }
  }

  readonly selectExample = (example: SpartanRunbookExample): void => {
    this.selectedExample.set(example);
    this.previewError.set('');
    this.updateCode(example);
    void this.loadExample(example);
  };

  private async loadExample(example: SpartanRunbookExample): Promise<void> {
    this.loadingDemo.set(true);
    this.demoComponent.set(null);
    try {
      const component = await example.load();
      if (this.selectedExample()?.id === example.id) this.demoComponent.set(component);
    } catch (error) {
      this.previewError.set('No se pudo cargar la demostración. ' + String(error));
    } finally {
      this.loadingDemo.set(false);
    }
  }

  private updateCode(example: SpartanRunbookExample): void {
    const snippets = this.snippets();
    const code = snippets[example.codeKey] ?? snippets.default ?? '';
    this.currentCode.set(code.replace(/@spartan-ng\/helm(?:\/[^'"]+)?/g, '@bigso/ui'));
  }

  readonly sourceUrl = (component: SpartanRunbookComponent): string =>
    'https://github.com/spartan-ng/spartan/tree/v1.11.2/apps/app/src/app/pages/%28components%29/components/%28' + component.slug + '%29';
  readonly sourceFileUrl = (file: string): string =>
    'https://github.com/spartan-ng/spartan/blob/v1.11.2/' + encodeURI(file);
  readonly slug = (value: string): string => value.toLocaleLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  readonly toggleTheme = (): void => {
    const dark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.classList.toggle('light', !dark);
    localStorage.setItem('bigso-theme', dark ? 'dark' : 'light');
    this.isDark.set(dark);
  };

  readonly copyCode = async (): Promise<void> => {
    if (!this.currentCode()) return;
    try {
      await navigator.clipboard.writeText(this.currentCode());
      this.copied.set(true);
      window.setTimeout(() => this.copied.set(false), 1600);
    } catch {
      this.copied.set(false);
    }
  };
}
