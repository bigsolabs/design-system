# Propiedad de componentes

Esta guía implementa el modelo aceptado en ADR-0002. Define quién mantiene cada componente y cuándo puede pasar a Bigso UI compartido.

Carlos Montes ocupa provisionalmente el rol de Responsable del sistema de diseño y mantenedor de `BigsoButtonComponent`, `BigsoTextFieldComponent`, `BigsoSelectComponent`, `BigsoCheckboxComponent`, `BigsoPanelComponent`, `BigsoCardComponent`, `BigsoIconTileComponent`, `BigsoEmptyStateComponent`, `BigsoBadgeComponent`, `BigsoStatusComponent`, `BigsoNoticeComponent`, `BigsoDisclosureComponent`, `BigsoLinkComponent`, `BigsoProductLinkComponent`, `BigsoProfileMenuComponent`, `BigsoSidebarComponent`, `BigsoSiteHeaderComponent`, `BigsoMarketingCtaSurfaceComponent` y `BigsoConfirmDialogComponent`. Cada componente debe tener su mantenedor registrado. Los diecinueve componentes del catálogo permanecen en estado Piloto hasta cumplir los criterios aplicables de ciclo de vida, compatibilidad y autorización.

ADR-0020 añade una excepción acotada a `mi-bigso-frontend`: todo componente visual de interfaz, incluido controles, estados y patrones reutilizables, se consume desde `@bigso/ui`; la aplicación conserva páginas y composiciones de producto, rutas, datos, permisos y reglas de negocio. El producto puede organizar los componentes del paquete y aportar estructura/contenido semántico, pero no implementar controles visuales locales ni copiar su código. El sidebar empaqueta también su backdrop móvil; el host conserva la apertura/cierre y la restauración del foco. Si falta una pieza, se agrega a `@bigso/ui` y se verifica allí. Esta regla es más estricta que la opción general de componentes propios descrita en ADR-0002 y solo aplica al piloto.

Para ese piloto, ADR-0020 también reemplaza la ubicación local del sidebar indicada originalmente en ADR-0010: el sidebar y el encabezado son componentes Piloto de `@bigso/ui`. Las páginas siguen siendo componentes de producto; sus elementos de interfaz reutilizables se componen desde el paquete.

## Elegir dónde vive un componente

| Capa | Cuándo usarla | Quién mantiene el código |
|---|---|---|
| **Spartan Brain** | Primitivas accesibles de Angular, como foco, teclado y semántica ARIA. | El equipo Spartan mantiene la dependencia; cada producto fija su versión y revisa sus actualizaciones. |
| **Bigso UI compartido** | Componentes que resuelven una necesidad corporativa y reutilizable en varios productos. | El responsable asignado al componente compartido mantiene su comportamiento, documentación y compatibilidad con los fundamentos de Bigso. |
| **Componente propio del producto** | Necesidades específicas, exploratorias o urgentes que no justifican esperar un release central. Puede componer Brain y Bigso UI. | El equipo del producto mantiene implementación, accesibilidad, seguridad y comportamiento. |

Spartan describe Brain como dependencia npm mantenida y Helm como código que se copia al producto y queda bajo control local. Bigso adopta esa separación de responsabilidades, pero define sus propias reglas de promoción y soporte. [Introducción](https://www.spartan.ng/documentation/introduction), [instalación](https://www.spartan.ng/documentation/installation).

## Reglas del ciclo de vida

### Componente propio

- El producto puede implementarlo en su aplicación sin pedir que primero se cree o publique un componente en Bigso UI.
- Debe respetar el contrato normativo de `brand`, incluidos tokens, accesibilidad, navegación por teclado, foco visible, movimiento reducido y objetivos táctiles de 44×44 px.
- El equipo del producto es responsable de seguridad, mantenimiento y pruebas adecuadas al comportamiento que implementa.
- La lógica de negocio y la identidad particular permanecen en el producto.

### Código copiado de Bigso UI

- Si el código fuente de Bigso UI está disponible y se copia, desde ese momento el producto es responsable de la copia y de sus cambios locales. Esta regla no promete un CLI ni un catálogo de recetas.
- La copia no recibe actualizaciones automáticas ni se presenta como la versión compartida vigente.
- Se registra como mínimo el componente de origen, repositorio o paquete, versión o revisión de origen, fecha de copia, responsable local y cambios posteriores.
- Se usa la [plantilla de procedencia](plantillas/procedencia-componente-copiado.md) y el responsable local consulta los [avisos centrales](avisos-de-componentes-copiados.md).
- El responsable local revisa y aplica manualmente las correcciones de accesibilidad y seguridad que se publiquen en el origen. El registro documental central está en [avisos de componentes copiados](avisos-de-componentes-copiados.md); aún no hay notificación proactiva ni frecuencia de revisión establecida.
- Cada producto mantiene un registro de procedencia por componente copiado, usando la [plantilla común](plantillas/procedencia-componente-copiado.md). No existe herramienta que genere o actualice copias automáticamente.

### Componente compartido

- Debe responder a una necesidad demostrada en más de un producto; un solo producto conserva la opción de mantener su componente local.
- Debe tener una persona responsable de mantenimiento y una especificación de comportamiento.
- Debe cumplir los tokens y reglas corporativas de accesibilidad, y documentar dependencias, estados y ejemplos de uso.
- Los cambios compartidos pasan por revisión y evidencia de compatibilidad antes del release, según la política de ADR-0016 y la matriz de ADR-0014.
- La lógica de negocio y los detalles de marca propios de un producto no entran en el componente compartido.

## Promoción de producto a compartido

1. El producto registra el problema y la evidencia de necesidad en otro producto.
2. Un proponente identifica un responsable que mantendrá el componente compartido.
3. Se separan las decisiones corporativas de la lógica e identidad particulares del producto.
4. Se documentan el contrato de comportamiento, API, estados, dependencias y criterios de accesibilidad.
5. Se revisa el componente contra el contrato normativo y se valida en los consumidores acordados.
6. Tras la aceptación de la promoción, Bigso UI mantiene el componente compartido. La copia existente en cada producto permanece bajo responsabilidad local hasta que ese producto decida migrarla.

## Límites pendientes

- ADR-0004 acepta el paquete Angular para la prueba local y excluye del MVP un catálogo separado de recetas copiables. La necesidad de ofrecerlas se reevaluará con evidencia del piloto.
- El repositorio establece plantilla y registro documental, pero no un mecanismo automatizado ni notificación proactiva a consumidores.
- Las variantes privadas y extensiones locales no son variantes oficiales de Bigso UI hasta que se promuevan y revisen.
- Esta guía no autoriza publicar paquetes ni migrar productos.
