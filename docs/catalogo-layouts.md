# Catálogo de Layouts de Bigso UI

**Estado:** Aprobado e implementado localmente el 2026-12-12.  
**Alcance mínimo:** los once tipos requeridos en este catálogo, implementados en `@bigso/ui` con ejemplos en su runbook.  
**Fuentes:** `brand` es normativa; Spartan aporta las APIs; PatternFly aporta estructura; Carbon guía UX; TailAdmin orienta composición administrativa; shadcn/ui y Preline aportan referencias modulares complementarias.

## Contrato común

Un Layout organiza regiones y puntos de composición; no es una aplicación completa ni una pantalla con lógica de negocio. Usa Luma, tokens/estilos Bigso vigentes, componentes públicos de Bigso UI y Blocks aprobados. El consumidor aporta identidad de producto, rutas/navegación, datos, permisos, servicios, reglas y persistencia. No se copian implementaciones de las referencias.

Cada Layout expone solo los inputs, eventos y slots necesarios; admite que el producto elija tema claro u oscuro sin imponer uno global; conserva semántica, teclado, foco visible y movimiento reducido; se adapta de 375 × 812 a 1440 × 900; y documenta componentes/Blocks usados. Los ejemplos del runbook usan datos ficticios y acciones locales observables.

## Catálogo mínimo aprobado

| ID | Layout | Propósito y composición incluida | Variantes incluidas | Fuera de alcance |
|---|---|---|---|---|
| L01 | **Application Shell** | Contenedor persistente: marca, header global, navegación lateral y un `main` para contenido proyectado. Reutiliza Sidebar/header compartidos. | Sidebar expandido/contraído en escritorio; navegación en overlay móvil bajo el breakpoint de 1024 px; tres composiciones de referencia para Administración, Workspace y Organización. El producto selecciona una según su arquitectura de información. | Rutas, permisos, servicios de perfil, múltiples shells de producto y lógica de navegación. |
| L02 | **Dashboard** | Composición de página de indicadores, métricas y reportes con BL-01, BL-02 y hasta dos BL-03. | Con/sin gráficas; carga, error y vacío en bloques que soportan esos estados. | Cálculos, adquisición de datos, selector global de período, dashboard configurable o editor de widgets. |
| L03 | **Collection / CRUD** | Gestión de entidades con BL-01, BL-04, BL-05 y BL-06; formularios de crear/editar, detalle de lectura y confirmación compartida. | Datos, vacío, sin coincidencias, carga y error; búsqueda/filtros opcionales; formulario crear o editar. | Dominio/API, persistencia, acciones masivas, exportación, configuración de columnas, gallery y master-detail. |
| L04 | **Entity Detail** | Consulta de una entidad: encabezado, estado, resumen de campos, secciones de contenido y actividad opcional con BL-07/BL-08. | Campos en una o varias columnas; contenido opcional y acciones proyectadas. | Edición, reglas de negocio, carga remota, historial automático y navegación. |
| L05 | **Master–Detail** | Lista y detalle simultáneos con colección lateral y panel de entidad seleccionado; reutiliza componentes/Blocks existentes. | Paneles divididos en escritorio y apilados/selección en móvil; seleccionado y sin selección. | Rutas, selección de dominio, sincronización remota, árbol jerárquico y edición inline. |
| L06 | **Settings** | Preferencias agrupadas por secciones con navegación interna, encabezados y contenido proyectado; hospeda controles/formularios existentes. | Una sección activa; panel lateral en escritorio y selector de sección adaptable en móvil. | Persistencia, detección de cambios no guardados global, configuración específica de un producto y políticas de acceso. |
| L07 | **Authentication** | Marco público centrado para los cuatro flujos de BL-10: acceso, registro, recuperación y verificación. | Cuatro variantes de presentación; marca/contenido secundario proyectables. | Autenticación, SSO/MFA real, sesión, credenciales, política de contraseña y redirecciones protegidas. |
| L08 | **Wizard** | Marco de proceso secuencial que presenta progreso, paso actual, contenido y región de acciones usando BL-16. | Pasos lineales, actual/anterior/siguiente, paso final; contenido y validación controlados por host. | Máquina de estados, validación de dominio, guardado, branching, persistencia, autosave y transiciones asíncronas. |
| L09 | **Workspace** | Espacio de trabajo con header contextual, navegación secundaria opcional, toolbar y área principal para contenido interactivo proyectado. | Área única o división de contenido/panel contextual; apilado en móvil. | Editor específico, canvas, drag-and-drop, colaboración realtime, estado de documentos y herramientas de dominio. |
| L10 | **Documentation** | Navegación técnica con índice lateral, jerarquía de secciones, encabezado de página, contenido y navegación anterior/siguiente proyectados. | Índice expandido/plegado y navegación móvil; artículo con/sin navegación entre páginas. | Parser Markdown/MDX, búsqueda/indexación, render seguro, versionado y generación de documentación. |
| L11 | **Marketing** | Marco público corporativo con regiones para marca, navegación, hero/contenido, secciones y CTA proyectados; usa BL-11 cuando aplique. | Navegación adaptable; composiciones de contenido y CTA dentro de la misma estructura. | Copy/identidad de campaña, CMS, SEO, analytics, formularios/transacciones y páginas de campaña completas. |

“Mínimo” significa que el catálogo incluye estos once tipos como base funcional de Layouts. Este corte implementa exactamente estos once; no agrega otros tipos ni variantes implícitas. Si la auditoría de APIs muestra una brecha, se documenta para decisión antes de ampliar contratos o crear componentes.

## Frontera con Blocks, componentes y plantilla

- Sidebar, header, overlays y controles siguen siendo componentes; cada Layout los ensambla, no los duplica.
- Layouts componen Blocks y componentes públicos, pero no adquieren APIs de negocio ni sustituyen el ownership del host.
- La plantilla administrativa de ADR-0027 continúa como proyecto copiable independiente que consume `@bigso/ui`; no es un Layout adicional ni queda habilitada por esta propuesta.
- No se agregan Foundations, componentes al catálogo integral de Spartan, Blocks ni contratos de integración externa.

## Criterios de cierre

1. Los once IDs están exportados por la API pública de `@bigso/ui` y tienen un ejemplo navegable propio en el runbook.
2. La API documenta regiones/slots, entradas/eventos, componentes/Blocks usados, responsabilidad del host, fuentes y exclusiones.
3. Cada Layout muestra sus variantes enumeradas, con acciones observables o inactivas con explicación; los ejemplos no requieren backend.
4. Los ejemplos se revisan en tema claro y oscuro a 375 × 812 y 1440 × 900; se verifica teclado/foco, semántica, estados y axe focalizado según aplique.
5. Instalación desde lockfile y build de producción pasan en biblioteca y runbook.
6. La evidencia y el cierre local se registran en la hoja de ruta. No incluye publicar paquetes, migrar `mi-bigso-frontend`, afirmar compatibilidad adicional ni implementar la plantilla de ADR-0027.

Los seis criterios se verificaron en el corte local; la evidencia está en [layouts-local-2026-12-12.md](verificaciones/layouts-local-2026-12-12.md). La fase queda cerrada. Todo Layout o variante adicional requiere una decisión separada antes de implementación.
