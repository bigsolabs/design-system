# Inventario de componentes del piloto

## Estado vigente — 2026-12-09

Los ADR-0021–0026 están aceptados e implementados. El piloto consume Sidebar y superficies desde `@bigso/ui`, migró las acciones destructivas a la variante correspondiente y reemplazó los dos `window.confirm()` de IAM por `BigsoConfirmDialogComponent`. La referencia `/design-system` incluye una demo interactiva del diálogo y documenta la semántica de `<dialog>` nativo. Hay 19 componentes en el catálogo, todos en estado **Piloto**. Los SRI actuales de UI y tokens coinciden con el lockfile. La biblioteca pasó 40/40 pruebas unitarias y build; el piloto pasó `npm ci`, `npm run check` y la suite de referencia E2E 9/9. La página de referencia pasó Lighthouse 100/100 en móvil claro y escritorio oscuro; el layout móvil no desborda 375 px. La revisión visual/accesible integral de los 19 componentes, temas y estados sigue abierta; inspecciones parciales no sustituyen ese gate.

**Fecha de revisión estática:** 2026-12-07  
**Decisión rectora:** ADR-0020 (aceptado)  
**Alcance revisado:** plantillas Angular bajo `mi-bigso-frontend/src/app`  
**Tipo de evidencia:** inspección estática; no equivale a revisión visual, de teclado o de contraste.

## Límite de responsabilidad

- `mi-bigso-frontend` conserva rutas, páginas, casos de uso, estado, datos, permisos, contenido, assets de producto y la composición/orden/distribución responsive de cada pantalla.
- Controles, navegación, superficies y patrones visuales reutilizables o interactivos se consumen desde `@bigso/ui`.
- El HTML semántico expresa estructura y contenido. El CSS del piloto puede organizar la composición, pero no duplicar superficies, variantes, estados o controles definidos por `@bigso/ui`.
- Una necesidad visual sin componente se incorpora primero a `@bigso/ui`, se registra en el catálogo y se verifica allí antes de adoptarla en el piloto.

## Revisión técnica independiente (corte histórico) — 2026-12-07

- La revisión estática delegada de `mi-bigso-frontend/src/app` no encontró enlaces nativos ni controles visuales locales, excepto los dos botones destructivos de IAM registrados bajo ADR-0022.
- El CSS local de `.button.danger` y sus estados también depende de esa decisión. El override `--bigso-sidebar-surface` / `--bigso-sidebar-active-surface` depende de ADR-0021. No se deben retirar o reemplazar antes de aceptar esos contratos.
- Logos, motivos gráficos, ilustraciones de red, órbitas, maquetas del landing y composición del lockup de acceso son recursos editoriales/branding estáticos; permanecen en la composición del producto según ADR-0020. Una auditoría posterior identificó `.final-cta-card` como superficie real con acción, no como decoración exenta; se registra como brecha pendiente de ADR-0023. La revisión no certifica comportamiento visual, teclado, contraste ni accesibilidad del conjunto.

## Auditoría de seguimiento (corte histórico) — 2026-12-07

- Una revisión adicional de los 17 componentes de `/ui` no encontró brechas estáticas nuevas de tema oscuro, ARIA, movimiento reducido ni objetivos táctiles fuera de los dos ADR pendientes. No sustituye la revisión visual integral.
- En el piloto, la lista de miembros dejó de mezclar `role="table"`/`columnheader` con tarjetas `listitem`; ahora representa de forma coherente una lista. Se retiraron selectores globales que estilaban el `label` interno de casillas y campos de `/ui`. La composición y distribución siguen en el producto, la presentación interna en el componente.
- Pasó `npm run check` después de estas correcciones: BES-015, lint, typecheck, 6 pruebas y build de producción.

## Verificación del enlace de producto — 2026-12-07

- La prueba de teclado detectó que `BigsoProductLinkComponent` renderizaba enlaces externos sin atributo `href`: la directiva `RouterLink` quitaba el destino nativo cuando recibía `null`. El componente ahora renderiza un enlace `RouterLink` solo para rutas internas y un `<a href>` para destinos externos.
- `@bigso/ui` pasó 15 pruebas unitarias y build. En `mi-bigso-frontend`, la regresión E2E verificó el enlace externo a 375 × 812, su área táctil, Tab/`:focus-visible` y el color de foco del tema oscuro. La suite serial del portal pasó 5/5; se corrigió su selector de tenant, que esperaba `role=option` en un botón real. `npm run check` pasó BES-015, lint, typecheck, 6 pruebas unitarias y build.
- No cierra la revisión integral visual/accesible de los 17 componentes ni las decisiones ejecutivas de ADR-0021/0022/0023/0024.

## Verificación de BigsoLink y referencias descargables — 2026-12-07

- `BigsoLinkComponent` tenía el mismo conflicto: `RouterLink` podía remover destinos externos y descargas. Se mantiene el `href` nativo; clic simple a rutas internas usa `Router.navigateByUrl`, mientras descargas, destinos externos y clics modificados conservan el comportamiento nativo.
- Playwright exige ahora `href` en todos los archivos descargables. La aserción descubrió que `tokens.css` se excluía de los assets, aunque el catálogo lo ofrece para descarga. Se incluyó en el build; `design-system:tokens -- --check` lo validó contra el generador.
- Después de `npm ci --legacy-peer-deps` con el tarball/SRI actualizado, `npm run check` pasó y las suites E2E de referencia y portal pasaron 13/13 en serie. Esto verifica las rutas de referencia y componentes presentes en esas suites, no todos los componentes ni todos sus estados.

## Revisión técnica delegada de cierre — 2026-12-07

- La inspección independiente del consumidor confirmó dos únicos controles HTML locales: `Retirar` y `Eliminar` en IAM. El CSS `.button.danger` / `.button.small` que los presenta también deberá retirarse al migrarlos. No son una excepción aceptada a ADR-0020; la adopción completa depende de ADR-0022. La composición de páginas, el contenido semántico y los elementos editoriales estáticos siguen dentro del límite permitido.
- La inspección independiente de los 17 componentes de `/ui` confirmó una base presentacional coherente, uso general de tokens, áreas táctiles y movimiento reducido en los componentes revisados. No certifica la cobertura de todos los estados y componentes: varias piezas no tienen pruebas propias visibles y no existe una revisión visual/accesible integral por componente, tema, tamaño y estado.
- La auditoría encontró tres fallbacks del header y dos del sidebar `--duration-fast` de `150ms`, distintos del token canónico `75ms`. Los cinco se alinearon en `@bigso/ui` a `75ms`; no se alteraron colores/tokens del sidebar sujetos a ADR-0021. No se ejecutaron pruebas para estos ajustes.
- Hallazgo original del sidebar, resuelto posteriormente bajo ADR-0021: ahora usa tokens semánticos del contrato y no requiere override cromático del consumidor.

## Aclaración de la superficie CTA — 2026-12-07

- La CTA final de la landing contiene una superficie de marca con gradiente, copy y un `BigsoLink`. Su wrapper visual está implementado localmente y, bajo ADR-0020, debe trasladarse a `@bigso/ui`; el piloto conservará copy, link, logo y formas decorativas. ADR-0023 propone tokens normativos para esa superficie. La extracción no se implementa hasta aprobar ese contrato de color.

## Revisión del preview local — 2026-12-07

- Se recargaron las rutas `/portal?local-preview=1&theme=light` y `/portal/products?local-preview=1&theme=dark` a 375 × 812. Ambas renderizaron sin overlay de compilación; el árbol accesible expone los controles del shell y los enlaces de producto. Las capturas muestran las composiciones de dashboard y productos con tarjetas/acciones de Bigso UI.
- En el drawer oscuro, el árbol accesible expuso un `dialog` modal etiquetado y la navegación principal; el foco inicial cayó en “Inicio”. `Escape` cerró el drawer y devolvió el foco al botón “Abrir menú”. En el menú de perfil, el DOM mostró `role="dialog"`, `aria-modal="false"`, nombre accesible y `aria-expanded`; `Escape` lo cerró y devolvió foco al activador. La vista oscura se revisó con `prefers-reduced-motion: reduce`.
- Los errores `TS2307` para `@angular/common/http` y `Could not resolve "zone.js"` desaparecieron al recargar las pestañas. La inspección local confirmó que TypeScript resuelve el import a `@angular/common/types/http.d.ts`, `zone.js@0.15.1` está instalado y `angular.json` lo declara como polyfill. Los servidores existentes usan Node 22.22.3.
- En estas rutas de preview siguen respondiendo 404 `/env.js` y `/favicon.ico`. El portal de preview con datos ficticios funciona con entorno vacío; este recorrido no verifica SSO, servicios reales, ni el favicon. No se modificó la configuración de despliegue.
- En `/portal/roles?local-preview=1&theme=light`, el `BigsoTextField` y botón de creación se renderizan, pero la lista de roles muestra error: `GET /api/portal/roles` responde 200 con `text/html` (fallback SPA), no JSON. Los fixtures están en `tests-e2e/portal.spec.ts`; el preview abierto no incluye ese backend/interceptor. No se accionaron botones de escritura ni borrado.
- La revisión cubre dos vistas del consumidor a tamaño móvil; no sustituye la verificación por componente, estado y tema indicada arriba.

## Hallazgo de accesibilidad del menú de perfil — 2026-12-07

- Lighthouse encontró `label-content-name-mismatch`: el `aria-label` anterior omitía las iniciales visibles del avatar. El componente actualizado incluye nombre e iniciales; seis pruebas unitarias y una aserción E2E verifican el nombre accesible y las iniciales renderizadas. La suite E2E del portal pasó 6/6.
- El piloto pasó typecheck y build de producción con el tarball actualizado; su SRI coincide con el lockfile y con los bundles instalados. La pestaña Lighthouse de 4201 sigue sirviendo una copia temporal del bundle anterior, así que la corrección aún debe reauditarse en un preview reconstruido.

## Hallazgos

## Contratos E2E del piloto — 2026-12-07

- Se amplió `mi-bigso-frontend/tests-e2e/portal.spec.ts` con comprobaciones E2E para estado vacío, estados de disponibilidad, tokens de Panel/Card en claro y oscuro, alertas de Notice, carácter pasivo de Badge y modal/teclado/restauración de foco de Sidebar. `design-system.spec.ts` también comprueba nombre accesible y teclado nativo de Disclosure.
- Las suites seriales de referencia y portal pasaron **19/19** con Node 22.22.3. La evidencia cubre el comportamiento integrado de estas piezas en las rutas del piloto; no sustituye una revisión visual completa en todos los tamaños y estados.
- Los localizadores usan rol más contenido; los roles `status` y `alert` de estas piezas no definen un nombre accesible separado. Las muestras de color se comparan como valores CSS calculados para evitar comparar HSL crudo con RGB computado.

| Área | Estado observado | Siguiente paso |
|---|---|---|
| Shell del portal | `BigsoSidebarComponent`, `BigsoProfileMenuComponent` y `BigsoButtonComponent` provienen de `@bigso/ui`; el host conserva permisos, destinos y eventos. En 390×844, se verificaron los límites Tab/Shift+Tab del drawer, Escape con retorno al trigger y navegación con foco al encabezado. El overflow del perfil se verificó con seis apps ficticias: nombre accesible, `aria-expanded`, grupo `aria-controls`, Escape y retorno al trigger. Se corrigieron la superposición del grupo y el alto del menú; a 1280×720, el teclado desplazó el panel para alcanzar y mostrar la última acción. La revisión técnica delegada no encontró bloqueos en el CSS actualizado; el overflow también se verificó en claro a 375×812. | Resolver ADR-0021 y retirar el override local del sidebar. Completar clic exterior y revisar el resto de componentes visuales y táctiles. |
| Acceso | CTA, avisos y enlaces de pie usan `@bigso/ui`; la superficie de `signin-card` ahora usa `BigsoCardComponent`, incluida la pantalla de error de lanzamiento. El host mantiene únicamente el ancho, la composición y los estilos tipográficos del contenido. | Revisar nombre accesible, foco y destino en la verificación completa por componente. |
| Landing | Header, CTA, enlaces, cards y badges usan componentes de `@bigso/ui`. Se eliminaron del host redefiniciones de superficies y reglas globales que alcanzaban internals del header; el host mantiene ubicación y ancho como composición. En navegador, a 1280×900 se revisó el header y su variante compacta al desplazar (900 px); a 375×812 no hubo desbordamiento horizontal y se observaron marca, CTA y activador de menú dentro del viewport. La verificación no cubre teclado, contraste WCAG ni todos los estados. Ilustraciones y diagramas siguen como composición editorial no interactiva. | Completar revisión por componente en claro/oscuro, teclado/foco y áreas táctiles aplicables. |
| IAM | Campos, selectores, casillas, paneles, cards, badges y acciones no destructivas usan `@bigso/ui`. `BigsoCheckboxComponent` cubre estados mixto/error con relaciones ARIA; pruebas unitarias y Playwright validan teclado nativo y estado accesible. Se retiraron del host los selectores heredados `.field`, `.control` y `input[type=checkbox]` que alcanzaban internals de esos controles. Hallazgo original resuelto posteriormente: `Eliminar` y `Retirar` usan la variante destructiva de BigsoButton. | Migrados a `BigsoButtonComponent` tras aceptar ADR-0022; el host conserva las acciones de negocio. La revisión visual/accesible integral sigue pendiente. |
| Dashboard y productos | Acciones, paneles, cards, estados y enlaces de producto usan `@bigso/ui`; los iconos de métricas y las marcas tipográficas de módulos usan `BigsoIconTileComponent`. `BigsoProductLinkComponent` conserva `href` externo y usa `RouterLink` solo para rutas internas; E2E confirma foco por teclado y token oscuro. La grilla, alineación, separación y contenido de las métricas quedan en el host. Se retiró el override de padding del `BigsoCard` de métricas; UI aplica el padding canónico de 24 px. | Completar verificación por componente de ambos temas, teclado y áreas táctiles en la adopción final. |
| Referencia del sistema de diseño | Header, CTA, índice, skip link, enlaces de descarga y pie usan `@bigso/ui`. `BigsoLink` conserva href nativo y navegación SPA interna; E2E valida href y respuesta de cada descarga, incluido `tokens.css`. `BigsoDisclosureComponent` conserva `<details>/<summary>`. En navegador, a 375×812 y en ambos temas, la paleta se abrió por teclado con Espacio; la tabla se ajustó al ancho visible sin desbordamiento horizontal. El header se inspeccionó visualmente en escritorio y móvil; teclado/foco y contraste integral siguen pendientes. Las tablas expresan contenido de referencia. | Completar revisión de enlaces y verificación integral de accesibilidad/contraste aplicable. Mantener las tablas como estructura semántica, sin tratarlas como control visual reutilizable. |

## Secuencia de cierre de la fase 7

1. **Completado:** ADR-0021 y ADR-0023 aceptados; Sidebar y CTA usan tokens canónicos y componente compartido.
2. **Completado:** todos los enlaces del piloto usan BigsoLink; rutas SPA y anclas se verificaron.
3. **Completado:** BigsoDisclosure conserva semántica nativa; revisión visual de la referencia en 375×812, ambos temas.
4. **Completado:** insignias pasivas y cards se consumen desde @bigso/ui.
5. **Completado parcialmente:** header migrado y tamaños visuales verificados; teclado/foco y contraste quedan dentro de la revisión integral.
6. **Completado:** ADR-0022 aceptado; acciones destructivas usan BigsoButton.
7. **Implementado; auditoría integral pendiente:** ADR-0024 foreground por tema y ADR-0025 16px táctil. Completar revisión de cada componente/estado en claro/oscuro: contraste WCAG, teclado/foco, nombres y estados accesibles, movimiento reducido, áreas táctiles y viewport estrecho. Se cubrieron algunos contextos previos, pero no todos los componentes. UI pasó 37/37 pruebas unitarias y build; el piloto pasó 22/22 E2E, check integral y build de producción. El lockfile y ambos SRI se verificaron con npm ci. El gradiente CTA requiere comprobación contextual en todos los puntos/estados y no sustituye la revisión humana.

La fase 7 permanece abierta hasta cerrar la revisión visual/accesible del conjunto adoptado. No publicar durante esta fase.

## Contraste del botón primario — 2026-12-07

- La inspección del preview `4201` detectó un botón blanco sobre brand oscuro con contraste 2,98:1 y perfil con nombre accesible anterior. El cálculo sobre los valores normativos del YAML confirma para `colors_dark.brand` / texto blanco **2,99:1**, y para `colors_dark.brand-hover` / texto blanco **1,99:1**; ambos fallan AA para texto normal.
- El código fuente y el paquete instalado de `@bigso/ui` tienen el mismo SHA-512 y el código actual del perfil incluye sus iniciales en el nombre. El servidor `4201` conserva un bundle anterior y no es evidencia válida de la versión actual del componente.
- En el preview nuevo de `4331`, Lighthouse de `/sign-in` en dark no reportó contraste insuficiente en `BigsoButton`; el único hallazgo fue el lockup de producto definido en CSS local del host. El portal protegido redirige a acceso en esa sesión aislada, así que esta ejecución no repite Lighthouse sobre el menú autenticado.
- ADR-0024 propone un token `brand-action-foreground` por tema sin cambiar el color de marca global. El contrato y la implementación esperan decisión ejecutiva.


## Actualización posterior — 2026-12-09

La tabla y los pasos pendientes anteriores describen la auditoría antes de la aprobación de ADR-0021–0025. Desde entonces, se implementaron tokens autónomos de Sidebar, variante destructiva para las dos acciones IAM, superficie CTA compartida y foreground primario por tema. El lockfile se actualizó con SRI de tarballs actuales y npm ci --legacy-peer-deps pasó con Angular 22.3.0 / Node 22.22.3. Sigue pendiente revisar visual y accesiblemente todos los componentes y estados; la fase 7 permanece abierta por esa revisión.
