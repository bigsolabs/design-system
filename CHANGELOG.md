# Historial de cambios

## En desarrollo local — componentes visuales del piloto

- `BigsoProfileMenuComponent` añade los inputs opcionales `compact` y `placement="sidebar"` para conservar el acceso al menú desde un sidebar colapsado y abrirlo hacia el espacio disponible.
- `BigsoFilterBarComponent` expone `searchPlaceholder` para describir el criterio esperado sin que cada consumidor reimplemente el control.
- Se añadió `BigsoButtonComponent` con variantes primary, secondary y ghost, tamaños medium/large, ancho completo, estados disabled/loading y foco visible con tokens claro/oscuro.
- El botón conserva semántica nativa y respeta movimiento reducido. La variante destructiva queda pendiente del contrato accesible de tokens; no se publica.
- El piloto migró el botón de acceso; las rutas y la llamada de autenticación siguen en la aplicación.
- Se añadieron `BigsoTextFieldComponent`, `BigsoSelectComponent` y `BigsoCheckboxComponent`; las páginas IAM del piloto ahora consumen esos controles desde el paquete.
- `BigsoCheckboxComponent` ahora cubre el estado mixto nativo (`indeterminate`, `aria-checked="mixed"`) y errores accesibles con `aria-invalid` y `aria-describedby`.
- Se añadieron `BigsoPanelComponent`, `BigsoCardComponent`, `BigsoStatusComponent` y `BigsoEmptyStateComponent` para compartir superficies y estados del piloto con tokens del contrato.
- Se añadió `BigsoNoticeComponent` para avisos de información, éxito, advertencia y error en el piloto.
- Se añadió `BigsoLinkComponent` para enlaces CTA nativos con variantes semánticas y destinos SPA provistos por el host; se preservan los href nativos, enlaces externos, descargas y clics con modificadores.
- Se añadió `BigsoProductLinkComponent` para filas de productos/aplicaciones configuradas por el host; los destinos internos usan Angular Router y los externos conservan el enlace nativo.
- `BigsoSidebarComponent` encapsula ahora el backdrop de su drawer móvil; `BigsoButtonComponent` permite exponer `aria-expanded` y `aria-controls` desde el host.
- `mi-bigso-frontend` los consume en IAM, dashboard y productos; la aplicación conserva los modelos, el contenido y la composición de página.

## En desarrollo local — adopción en `mi-bigso-frontend`

- Se añadieron `BigsoSidebarComponent` y `BigsoSiteHeaderComponent` como componentes **Piloto**.
- El sidebar expone navegación configurable sin decidir permisos o rutas del producto.
- El encabezado expone marca, navegación y acción; se corrigió el tamaño responsive del logo y el cierre de navegación móvil.
- Se añadió `@angular/router` como peer de la combinación Angular 22.3.0 del piloto.
- `BigsoProfileMenuComponent` mantiene sus outputs y flujos aceptados; al abrirse mueve el foco al primer control, y todas las acciones se bloquean durante operaciones pendientes.
- Las opciones de tenant usan botones nativos, sin anunciar un listbox que no implementa navegación por flechas.
- El header mantiene targets de navegación de al menos 44 px y su clon de medición queda fuera del árbol accesible.
- Build del paquete y build de producción del piloto completados localmente; no hay publicación.

## [1.0.1](https://github.com/cmontesvergara/bigso-ui-angular/compare/v1.0.0...v1.0.1) (2026-08-15)

### Bug Fixes

- **profile-menu:** evita acciones de sesión duplicadas.

# 1.0.0 (2026-08-15)

### Features

- Añade el menú de perfil corporativo BIGSO.
