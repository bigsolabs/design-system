# Verificación local de Layouts — 2026-12-12

## Resultado

El catálogo aprobado en ADR-0039 quedó implementado en el checkout local de `@bigso/ui` y demostrado en su runbook. La fase se cierra con los once Layouts dentro del alcance acordado. No se publicó el paquete ni se migró `mi-bigso-frontend`.

## Artefactos

- Biblioteca: `/Users/cmontes/BIGSO/@bigso/ui-angular`
- API de Layouts: `projects/ui-angular/src/lib/layouts/layouts.ts`
- Exports públicos: `projects/ui-angular/src/public-api.ts`
- Contrato de API: `docs/layouts-api.md`
- Demo del runbook: `apps/p0-demo/src/layouts.ts`
- URL local: `http://127.0.0.1:47007/?demo=layouts`
- Vistas individuales: `?demo=layouts&layout=l01` a `?demo=layouts&layout=l11`; el directorio contiene enlaces directos a cada una.
- Paquetes locales consumidos desde lockfile: `artifacts/bigso-ui-0.0.0-local.tgz` y `artifacts/bigso-tokens-p0.tgz`.

## Inventario entregado

| ID | Layout | Evidencia en el runbook |
|---|---|---|
| L01 | Application Shell | Shell persistente con header, navegación y una región `main`; mantiene los selectores existentes de Admin Layout. |
| L02 | Dashboard | Métricas, panel de gráfica y contenido de reporte. |
| L03 | Collection / CRUD | Filtros, tabla, estados y acciones de colección. |
| L04 | Entity Detail | Resumen y secciones de detalle de una entidad. |
| L05 | Master–Detail | Selección de registro actualiza el panel de detalle. |
| L06 | Settings | Navegación de secciones, controles y acción local observable. |
| L07 | Authentication | Marco de acceso con formulario y contenido proyectado. |
| L08 | Wizard | Avance entre pasos con progreso y encabezado actualizado. |
| L09 | Workspace | Header contextual, toolbar y área de trabajo proyectada. |
| L10 | Documentation | Índice técnico, contenido y navegación de artículo. |
| L11 | Marketing | Regiones públicas de marca, navegación, contenido y CTA. |

## Verificaciones ejecutadas

- `npm run build` de la biblioteca: **pasó** en Node 22.22.3. ng-packagr emitió advertencias conocidas de condiciones de exportación; el build terminó correctamente.
- Empaquetado local y `npm ci --ignore-scripts` del runbook usando el tarball fijado en el lockfile: **pasó**; 329 paquetes instalados y cero vulnerabilidades reportadas.
- `npm run build` de producción del runbook: **pasó**.
- Lighthouse móvil, viewport 375 × 812, tema claro: Accesibilidad 100, Best Practices 100, SEO 100 y Agentic Browsing 100; 40 auditorías pasaron.
- Viewport 375 × 812: ancho del documento 375 px y los once IDs presentes.
- Viewport 1440 × 900, tema oscuro: ancho del documento 1440 px y una sola región `main` del shell.
- Recorrido funcional: Master–Detail actualiza el detalle al seleccionar “Solicitud 1047”; Settings cambia a Notificaciones y refleja la opción marcada; Wizard avanza a Contacto y actualiza el progreso.
- El runbook presenta un directorio de once tarjetas; cada enlace abre una sola composición. Application Shell, Dashboard, CRUD, Entity Detail, Master–Detail, Settings y Workspace comparten el shell de producto. Authentication, Documentation y Marketing se muestran sin el sidebar administrativo.
- Application Shell expone tres composiciones de sidebar —Administración, Workspace y Organización—, cada una con identidad, grupos, iconos, contexto del espacio/tenant, ayuda y perfil. El producto elige la arquitectura de información para su shell; Dashboard, CRUD, Entity Detail, Master–Detail, Settings y Workspace pueden compartirlo. No se asigna un sidebar independiente a cada página. El demo deja comparar las tres composiciones y el estado expandido/compacto.
- El directorio muestra esas tres composiciones antes de las tarjetas de Layouts, con grupos de navegación, contexto y enlaces directos para revisar cada sidebar sin entrar a los Layouts uno por uno.
- La parte inferior del sidebar usa `BigsoProfileMenuComponent`: nombre e iniciales abren un menú con perfil, preferencias, ayuda, cambio de tenant, aplicaciones conectadas y cierre de sesión. En variante compacta conserva el activador accesible; desde el sidebar el menú se abre hacia el área de contenido. Las acciones del runbook emiten mensajes locales y no ejecutan operaciones de cuenta.
- La revisión del 2026-12-12 eliminó títulos y descripciones duplicados en las fichas. ADR-0040 reemplaza el sidebar oscuro fijo: superficie, foreground, texto secundario, activo, separador y foco derivan de los colores del tema activo. El runbook inicia explícitamente en claro salvo que exista una preferencia local guardada.
- Aplicación verificada en `http://127.0.0.1:47007/?demo=layouts`: a 1440 × 900, L05 muestra un solo título visible; en claro el fondo de Sidebar es blanco (`rgb(255, 255, 255)`) y en oscuro es la superficie elevada (`rgb(30, 41, 59)`). La composición seleccionada en L01 cambia entre Administración, Workspace y Organización; L06 inicia con Organización y L09 con Workspace. Authentication, Documentation y Marketing mantienen sus estructuras sin el sidebar administrativo.
- Se regeneraron los tokens desde el contrato de `brand`, se empaquetó `@bigso/tokens` localmente y se actualizó la integridad del lockfile del runbook. El build de producción del consumidor terminó correctamente. El build actual de `@bigso/ui` también terminó correctamente; ng-packagr conservó sus advertencias conocidas sobre condiciones de exportación.
- La clave de seguimiento de enlaces del Sidebar usa la etiqueta y ya no produce las advertencias Angular por rutas repetidas en este demo. La consola quedó sin errores ni advertencias en la revisión final.
- Se quitó la cabecera repetida: cada vista muestra el identificador de Layout como contexto de navegación y deja el encabezado visible a la composición concreta (por ejemplo, “Bandeja de solicitudes”). La etiqueta y descripción del catálogo se mantienen para lectores de pantalla.
- Se reemplazaron los placeholders principales: Dashboard muestra una serie SVG con título y descripción accesibles; Collection incluye una pista de búsqueda; Wizard presenta campos distintos para organización/contacto y un paso de revisión; Workspace contiene un tablero contextual con estados y tareas; Master–Detail incluye responsables, prioridad, estado y acciones locales.
- El build de producción del runbook terminó correctamente después de estos ajustes; el preview sigue en el puerto `47007`.
- Se recorrieron los once enlaces: se mostró un solo Layout a la vez, sin overflow horizontal en el viewport de escritorio usado. A 375 × 812, Application Shell no tuvo overflow y la navegación queda en drawer cerrado hasta que el consumidor la abre.
- Los Layouts se componen con regiones semánticas, mantienen una sola región `main` bajo el shell y exponen foco/teclado nativos de sus controles.

## Alcance del resultado

La revisión cubre el catálogo y las interacciones locales descritas arriba. Lighthouse se tomó antes de este ajuste; para el cambio actual se revisaron los tokens calculados en claro/oscuro, la vista L05 en escritorio y Application Shell a 375 × 812. En móvil el documento midió 375 px y el sidebar permanece cerrado fuera del viewport. Esto no equivale a una revisión manual de cada estado en ambos temas. No se declara compatibilidad fuera de la combinación instalada en el consumidor ni se amplía el contrato aprobado.

La distribución sigue siendo un artefacto local `0.0.0-local`: no publicar, no migrar el piloto, no implementar la plantilla administrativa de ADR-0027 y no añadir Layouts o variantes nuevos en este cierre.
