# ADR-0021: Tokens semánticos para el sidebar de Bigso UI

- **Estado:** Aceptado el 2026-12-09
- **Fecha:** 2026-12-07
- **Responsable:** Carlos Montes
- **Decisor:** usuario
- **Relacionados:** ADR-0003, ADR-0013, ADR-0019, ADR-0020

## Contexto

`BigsoSidebarComponent` ya se importa desde `@bigso/ui`, pero su CSS usa valores HSL/hex de respaldo y variables `--color-ink-inverse` y `--color-body-muted-inverse` que no existen en los tokens canónicos. En el piloto, `mi-bigso-frontend/src/styles.css` proporciona `--bigso-sidebar-surface` local. Sin ese override, el resultado depende de valores ausentes y puede perder contraste en modo oscuro. Esto contradice la regla de ADR-0020 de consumir los tokens del sistema y hace que el componente no sea portable a otro consumidor.

El diseño local actual muestra un sidebar permanentemente oscuro, también cuando el resto de la página cambia de tema. Hace falta fijar si esa superficie es una excepción semántica del componente o si debe invertirse con el tema global.

## Opciones

### A. Tokens semánticos dedicados a navegación — recomendada

Añadir al contrato normativo tokens para superficie del sidebar, texto principal/secundario, superficie activa, separadores y foco. Mantener su paleta oscura deliberada en ambos temas y retirar colores/overrides locales. Valores evaluados para preservar el diseño actual: superficie `hsl(240 32.4% 13.3%)`, texto principal blanco, texto secundario `hsl(232 20% 74%)`, activo `hsl(243 75% 59% / 22%)` y separador blanco al 12 %. El acento puede referenciar la marca existente; el anillo necesita una variante específica de alto contraste.

**Contraste calculado sobre la superficie propuesta** (composición alfa incluida): texto principal 17.56:1, secundario 8.47:1 y texto principal sobre activo 14.67:1. El `brand-ring` actual alcanza 2.79:1 sobre esa superficie, bajo el mínimo gráfico de 3:1. Una variante candidata del mismo matiz, `hsl(243.4 75.4% 70%)`, alcanza 4.89:1 y debe incorporarse como token de foco si se acepta esta opción.

La opción B también cumple los pares medidos con tokens generales: texto principal 17.84:1 en claro y 19.26:1 en oscuro; secundario 7.58:1 y 7.87:1; texto activo 7.07:1 y 6.25:1; anillo `brand-ring` 6.30:1 y 3.20:1. La elección no depende de contraste de texto: A conserva el sidebar oscuro existente y amplía `brand`; B no amplía tokens, pero invierte la apariencia del panel según el tema.

**Impacto:** conserva el sidebar oscuro en ambos temas, vuelve autónomo el componente y amplía la fuente canónica con roles semánticos reutilizables. Los valores de color propuestos siguen sujetos a aprobación.

### B. Reutilizar tokens generales según el tema

Usar `surface`, `ink`, `body`, `brand-surface` y `border` existentes, con una superficie clara en tema claro y oscura en tema oscuro.

**Impacto:** no amplía el contrato, pero cambia visiblemente el sidebar del piloto y puede exigir una decisión de producto sobre su apariencia.

### C. Mantener un tema privado del componente

Dejar CSS y variables propios en Bigso UI y documentar que cada consumidor debe proveer valores.

**Impacto:** evita cambiar `brand`, pero desplaza la responsabilidad de tokens a cada consumidor y repite el problema del override local; no se recomienda bajo ADR-0020.

## Recomendación original

Se recomendó la opción A con validación de contraste, soporte claro/oscuro y consumo sin overrides de producto. Esta recomendación fue aceptada el 2026-12-09 y su implementación se registra en la evidencia del piloto.

## Decisión ejecutiva

Aceptado por Carlos Montes el 2026-12-09: opción A recomendada, con sidebar oscuro en ambos temas y foco hsl(243.4 75.4% 70%).

El adaptador Maia del portal y de la plantilla enlaza los roles de Sidebar de Spartan con los seis tokens canónicos de navegación. La superficie permanece oscura en claro y oscuro. Se confirmó la aplicación de estos tokens en los marcos de referencia y en el consumidor independiente. [Evidencia](../verificaciones/referencia-spartan-maia.md#cierre-del-sidebar).

**Vigencia:** ADR-0040 reemplaza los valores fijos de color del sidebar. Se conservan la decisión de usar roles semánticos, el requisito de contraste y el foco visible; la superficie y sus colores ahora derivan del tema activo.
