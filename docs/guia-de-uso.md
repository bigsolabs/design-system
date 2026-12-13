# Guía de uso de Bigso UI

Esta guía describe el consumo local aprobado para el MVP. `@bigso/ui` aún no está publicado; no instales el paquete desde npm Registry.

## Instalar el artefacto local

Desde la raíz de `mi-bigso-frontend`, después de construir ambos paquetes localmente:

```sh
npm install ../@bigso/ui-angular/dist/bigso-ui-0.0.0-local.tgz ../brand/bigso-design-system/dist/adr-0019-body-muted/bigso-tokens-0.0.0-local.tgz
```

Los paquetes ahora viven en el mismo repositorio. En la raíz de `bigso-design-system`, valida y empaqueta tokens:

```sh
npm run tokens:pack
```

Construye y empaqueta la biblioteca desde el mismo checkout:

```sh
cd packages/ui-angular
npm run build
npm pack --pack-destination dist
```

Estos comandos generan artefactos locales y no publican paquetes.

### Consumir las recetas Maia

Carga el preset de Brain y los tokens de marca antes del adaptador semántico de la aplicación. Incluye el FESM instalado en el escaneo de Tailwind para que Tailwind emita las utilidades que usa la biblioteca.

```css
@import "@spartan-ng/brain/hlm-tailwind-preset.css";
@import "@bigso/tokens/tokens.css";
@import "./assets/design-system/spartan-theme.css";
@source "../node_modules/@bigso/ui/dist/fesm2022";
```

El adaptador toma `--muted` de `--color-surface-canvas`, `--muted-foreground` de `--color-body-muted` y `--primary-foreground` de `--color-brand-action-foreground`. Las páginas antiguas pueden usar su alias `--text-secondary` para texto. Esta correspondencia mantiene los roles de fondo y texto de Spartan en los dos temas.

En una vista administrativa, importa `BigsoAdminLayoutComponent` y aporta los grupos de enlaces y el contenido. La vista de comercio documenta cómo usar las superficies Maia y componer pestañas, progreso, gráficas y tablas desde `@bigso/ui`. [Catálogo](catalogo-de-componentes.md#bloques-del-catálogo-en-maia) · [Evidencia](verificaciones/referencia-spartan-maia.md#resumen-de-comercio).

Usa `contentIncludesMain` si las rutas del producto ya tienen su propio `main`. Con `mobileNavigation` puedes enfocar el encabezado del destino tras completar la navegación. Para celdas con controles compartidos, importa `HlmTableImports` y compón sus directivas con los componentes de `@bigso/ui`. [Ejemplos del portal](verificaciones/alcance-piloto-spartan.md#resultados-del-10-de-diciembre-de-2026).

Para gráficas de una serie basta `BigsoSeriesChartComponent`. Usa `BigsoCartesianChartComponent` cuando debas comparar series o mostrar intervalos. Usa `BigsoPolarChartComponent` con un `id` único por panel, etiquetas de serie distintas y dimensiones coherentes para cada radar. Las leyendas y el desglose complementan el color; no se requiere pasar el puntero para consultar los valores. Para datos esquemáticos de ubicación, `BigsoLocationMapComponent` recibe las coordenadas o los polígonos y el detalle de cada lugar. [Ejemplos verificados](verificaciones/referencia-spartan-maia.md#gráficas-y-mapas).

En un índice documental, habilita `collapsible` en cada grupo que deba plegarse y usa `expanded: false` cuando deba iniciar cerrado. Para una ruta con barra de iconos, registra `provideBigsoAdminCompactSidebar()` en sus `providers` y aporta un `icon` Lucide para cada enlace. Los enlaces conservan su etiqueta en móvil y al expandir la barra en escritorio. [Marcos de referencia](verificaciones/referencia-spartan-maia.md#marcos-administrativos).

La única combinación soportada actualmente es la registrada en la [matriz de compatibilidad](compatibilidad.md). No se afirma compatibilidad con otras versiones de Angular, Tailwind CSS, Spartan, RxJS o `@ng-icons`.

## Registrar el componente en Angular

### Botón

`BigsoButtonComponent` estandariza la presentación del control y sus estados. La aplicación conserva su acción mediante el evento DOM `click`:

```ts
import { BigsoButtonComponent } from '@bigso/ui';
```

```html
<bigso-button
  variant="primary"
  size="large"
  [fullWidth]="true"
  [loading]="signInPending()"
  (click)="startSignIn()">
  Iniciar sesión
</bigso-button>
```

Variantes actuales: `primary`, `secondary`, `ghost` y `destructive`. La variante destructiva toma fondo, texto y borde de tokens semánticos de error (ADR-0022). El estado `loading` deshabilita el control y expone `aria-busy`; el botón interno es nativo y su tipo predeterminado es `button`. Para contenido visual al final puede proyectarse un SVG con el atributo `bigsoButtonEndIcon`. El foreground de `primary` cambia por tema mediante `brand-action-foreground` (ADR-0024).

Entradas ARIA disponibles: `ariaLabel` establece `aria-label`; `ariaExpanded` establece `aria-expanded`; y `ariaControls` establece `aria-controls`. Usa `ariaExpanded` y `ariaControls` cuando el botón controla un panel o región cuyo estado se comunica con esos atributos. Evita `ariaLabel` si el contenido proyectado ya da un nombre suficiente; cuando se necesite, conserva en el nombre accesible las palabras visibles del botón para que voz y reconocimiento de voz coincidan con la etiqueta presentada.

### Casilla

`BigsoCheckboxComponent` usa un `<input type="checkbox">` nativo. El host controla los estados `checked` e `indeterminate`; la casilla nativa conserva el comportamiento de teclado y el componente expone `aria-checked="mixed"` para la selección parcial. La ayuda y el error se enlazan con `aria-describedby`; el estado de error expone `aria-invalid="true"`.

```html
<bigso-checkbox id="apps" [checked]="allSelected" [indeterminate]="someSelected"
  [hint]="'Seleccionadas: ' + selectedCount"
  (checkedChange)="allSelected = $event"
  (indeterminateChange)="someSelected = $event">
  Seleccionar todas las aplicaciones
</bigso-checkbox>

<bigso-checkbox id="terms" [checked]="accepted" [error]="termsError"
  (checkedChange)="accepted = $event">
  Acepto los términos de servicio
</bigso-checkbox>
```

Usa el estado mixto para representar una selección parcial real del grupo, no como estado visual independiente. Una interacción nativa limpia `indeterminate`; el host actualiza `indeterminate` mediante `(indeterminateChange)`.

### Panel

`BigsoPanelComponent` se aplica a una sección HTML para aportar la superficie corporativa y conservar el contenido como composición del host:

```ts
import { BigsoPanelComponent } from '@bigso/ui';
```

```html
<section bigsoPanel>
  <header class="panel-heading">
    <h2>Equipo</h2>
    <p>Personas de la organización.</p>
  </header>
  <!-- El host conserva el contenido y las acciones del producto. -->
</section>
```

El panel usa tokens de superficie, borde, radio, sombra y espacio; no recibe datos ni implementa lógica de negocio.

### Tarjeta, estado e información vacía

`BigsoCardComponent`, `BigsoStatusComponent` y `BigsoEmptyStateComponent` aportan la presentación base. El host decide su contenido y cuándo aparecen:

```ts
import {
  BigsoCardComponent,
  BigsoEmptyStateComponent,
  BigsoStatusComponent,
} from '@bigso/ui';
```

```html
<div role="list">
  <article bigsoCard role="listitem">
    <h3>Connect</h3>
    <bigso-status tone="success">Disponible</bigso-status>
  </article>
</div>

<div bigsoEmptyState>No hay resultados para esta organización.</div>
```

Los tonos admitidos por `BigsoStatusComponent` son `success`, `warning`, `error` e `info`. Error se anuncia como alerta; los otros tonos como estado. El contenido y los datos siguen bajo control del producto.

`BigsoNoticeComponent` presenta los estados de aviso sin apropiarse de la condición ni del texto:

```html
<bigso-notice tone="error">No fue posible guardar los cambios.</bigso-notice>
<bigso-notice tone="success" [hidden]="!saved()">Cambios guardados.</bigso-notice>
```

El tono `error` usa un anuncio de alerta asertivo; los demás tonos usan un estado cortés. El atributo `hidden` también oculta el host del componente.

`BigsoBadgeComponent` presenta etiquetas pasivas de metadatos con tokens de marca. No usa regiones vivas; para comunicar disponibilidad o cambios de estado usa `BigsoStatusComponent`.

```html
<bigso-badge>Rol protegido</bigso-badge>
```

`BigsoLinkComponent` centraliza el estilo y el comportamiento base de enlaces; el host conserva destino, texto y decisión de navegación. Las variantes `primary`, `secondary` y `quiet` cubren acciones tipo CTA; `text` y `muted`, enlaces inline; `skip`, el salto accesible al contenido; `resource`, enlaces presentados como tarjetas completas. `download` conserva el atributo HTML de descarga. La forma puede ser `rounded` o `pill`:

```html
<bigso-link variant="primary" shape="pill" href="/sign-in">Iniciar sesión</bigso-link>
<bigso-link variant="quiet" href="#ecosistema">Conoce el ecosistema</bigso-link>
<bigso-link variant="resource" [download]="true" href="assets/manual.pdf">Descargar manual</bigso-link>
```

Las rutas internas usan `RouterLink` para navegación SPA; el host conserva los destinos y las políticas. Si usa fragmentos, la configuración del router de la aplicación debe habilitar `anchorScrolling`. Los enlaces externos conservan navegación nativa. Para una fila de producto o aplicación, usa `BigsoProductLinkComponent`:

```html
<bigso-product-link [href]="product.url" [name]="product.name"
  [description]="product.description" [logoUrl]="product.logoUrl" />
```

Las rutas internas usan navegación SPA; los enlaces externos conservan navegación nativa. La biblioteca no consulta disponibilidad ni permisos.

`BigsoDisclosureComponent` conserva la semántica y el comportamiento nativos de `<details>/<summary>` y aplica tokens del sistema al foco y la superficie:

```html
<bigso-disclosure summary="Ver detalles">
  <p>Contenido que el usuario puede expandir o contraer.</p>
</bigso-disclosure>
```

El host controla el texto del resumen y el contenido; no agregues roles ARIA ni controles de teclado que dupliquen el comportamiento nativo.

`BigsoProfileMenuComponent` es standalone. Impórtalo en el componente host y pasa los datos y las intenciones de acción:

```ts
import {
  BigsoActiveApplication,
  BigsoProfileMenuComponent,
  BigsoProfileUser,
  BigsoTenantOption,
} from '@bigso/ui';
```

```html
<bigso-profile-menu
  id="portal-profile-menu"
  [user]="profileUser"
  [tenants]="availableTenants"
  [currentTenantId]="currentTenantId"
  [activeApplications]="activeApplications"
  [currentApplicationName]="'Mi BIGSO'"
  [pending]="logoutPending"
  [tenantSwitchPending]="tenantSwitchPending"
  (tenantSelected)="switchTenant($event)"
  (profileRequested)="goToProfile()"
  (settingsRequested)="goToSettings()"
  (helpRequested)="openHelp()"
  (logoutRequested)="logout($event)" />
```

El `id` tiene un valor predeterminado; asígnalo explícitamente cuando la misma página contenga más de un menú de perfil para mantener únicos los identificadores ARIA internos.

El paquete es presentacional: no inyecta Router, HTTP ni servicios de autenticación. Los eventos son intenciones; el host controla las rutas, permisos, sesiones y errores.

## Sidebar y encabezado del piloto

`BigsoSidebarComponent` recibe los elementos de navegación ya autorizados por el producto. `BigsoSidebarItem` contiene `label`, `route`, `icon` y `section` opcional. El host filtra los elementos, selecciona rutas y conecta `(closeRequested)` con el ciclo de navegación de su aplicación. El componente aporta presentación, estados responsive, manejo de foco y Escape.

`BigsoSiteHeaderComponent` recibe `BigsoSiteHeaderConfig`: variante (`landing` o `design-system`), marca y dimensiones, etiqueta de navegación, enlaces, acción principal y límites opcionales de compactación. La página anfitriona decide los destinos y el contenido. Los dos componentes están en estado **Piloto**; no se presentan como API estable ni como compatibilidad general.

En `mi-bigso-frontend`, los componentes Angular de interfaz importados por páginas y shell vienen de `@bigso/ui`. El producto mantiene sus páginas/rutas, datos, permisos y composición visual. Esta regla específica está en ADR-0020; no cambia la opción general de componentes propios de ADR-0002 para otros productos.

## Responsabilidades del host

- `tenantSelected` entrega el identificador solicitado. El host debe comprobar que pertenece a `availableTenants`, cambiar el contexto autenticado y actualizar `currentTenantId`. Activa `tenantSwitchPending` mientras la operación está en curso.
- `logoutRequested` entrega `application` o `global`. El host define qué sesión revocar y cómo continuar el flujo SSO; activa `pending` mientras resuelve la operación.
- Los outputs `profileRequested`, `settingsRequested` y `helpRequested` no navegan por sí solos.
- Las operaciones pendientes deshabilitan las acciones del menú. El menú muestra `Cerrando sesión…` durante logout.

## Tokens y temas

Bigso UI declara `@bigso/tokens` como peer obligatorio. Para consumir solo los tokens corporativos genéricos, importa esta hoja una sola vez:

```css
@import "@bigso/tokens/tokens.css";
```

Si el consumidor usa las recetas y componentes Spartan con Luma, importa en su lugar el tema Spartan Bigso autónomo después de la hoja oficial Luma:

```css
@import "@bigso/ui/spartan/luma.css" layer(spartan-themes);
@import "@bigso/tokens/spartan-bigso.css" layer(spartan-themes);
```

No cargues `tokens.css` junto con `spartan-bigso.css`: la segunda hoja ya contiene los tokens corporativos y los roles semánticos de Spartan con valores predeterminados Bigso. Ambas hojas incluyen temas `.light`, `.dark` y preferencia del sistema. El producto decide si activa globalmente el modo oscuro; Bigso UI no crea ni persiste esa preferencia. El producto no debe esperar que cambiar `--color-brand` en runtime cambie `--primary`: el futuro theming por usuario o tenant deberá aplicar overrides semánticos y definir su sincronización con tokens corporativos.

En `mi-bigso-frontend`, el adaptador Spartan permanece en `src/assets/design-system/spartan-theme.css`; el CSS generado local se conserva para rollback, pero se excluye de los assets de producción para evitar una copia obsoleta.

## Accesibilidad y límites

- Los botones del menú tienen tamaño táctil mínimo de 44 px y foco visible.
- Escape cierra el menú y devuelve el foco al botón disparador; el clic exterior también lo cierra.
- En pantallas móviles cortas, el menú limita su altura y desplaza el contenido dentro de la tarjeta para conservar alcanzables todas las acciones.
- Cambio de tenant, logout de aplicación y logout global se conectan desde el host y requieren validarse contra su backend/SSO real.
- El paquete se verificó en el piloto con la combinación exacta de la matriz. No se afirma compatibilidad general con Angular 18–22.
- No publicar, deprecar ni migrar otros consumidores sin autorización ejecutiva específica.


## Superficie promocional

`BigsoMarketingCtaSurfaceComponent` (`<bigso-marketing-cta-surface>`) controla la superficie y el layout base con tokens `brand-marketing-cta-*`. Proyecta el contenido sin inputs ni lógica; copy, enlaces, logo y formas editoriales permanecen en el producto. Los seis tokens conservan valores en ambos temas (ADR-0023).

Los controles de texto y selección elevan el texto a 16 px como mínimo bajo `pointer: coarse`; `body-sm` sigue siendo 14 px en escritorio (ADR-0025).

### Indicadores de carga

Importar `HlmSpinnerImports` desde `@bigso/ui` y usar `<hlm-spinner aria-label="Cargando contenido" />`. Para operaciones reales, asociar el indicador con un estado observable y anunciar su finalización. La muestra `/spinners` permite iniciar y completar la operación local.
