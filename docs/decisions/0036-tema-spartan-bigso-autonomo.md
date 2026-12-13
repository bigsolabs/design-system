# ADR-0036 — Tema Spartan Bigso autónomo con valores predeterminados

- Estado: Aceptado por Carlos Montes el 2026-12-12.
- Responsable: Carlos Montes.
- Relacionados: ADR-0003, ADR-0013, ADR-0018, ADR-0021, ADR-0029, ADR-0032, ADR-0034 y ADR-0035.

## Contexto

Los productos Bigso usarán componentes de Spartan. El primer diseño distribuye tokens genéricos en `@bigso/tokens/tokens.css` y un overlay Luma separado que los referencia con `var(--color-...)`. Eso obliga a importar dos hojas de Bigso para activar el tema y permite que el overlay se publique con nombres semánticos de Spartan sin sus valores resueltos en el propio artefacto.

Se necesita una alternativa directa para consumidores Spartan sin eliminar el paquete de tokens reutilizable por consumidores que lo prefieran.

## Decisión

`@bigso/tokens` exportará dos hojas opcionales:

- `@bigso/tokens/tokens.css`: tokens corporativos genéricos.
- `@bigso/tokens/spartan-bigso.css`: tokens corporativos y roles semánticos que Spartan espera, juntos en una hoja autónoma.

El generador producirá la segunda hoja desde el contrato YAML canónico. Sus aliases Spartan tendrán valores Bigso literales resueltos, no referencias `var(--color-...)` a la otra hoja. También incluirá los tokens `--color-*` corporativos para los estilos de aplicación que ya los consumen. El consumidor elige una hoja y no importa ambas.

El estilo upstream Luma que acompaña el preset de Spartan se mantiene intacto. Las variables semánticas específicas de Spartan, incluida la base `--radius: 0.625rem` requerida por su preset, viven en la hoja Bigso Spartan. No se modifica la escala de espaciado de Tailwind ni se reemplazan geometría, bordes o sombras de Luma sin una decisión explícita.

El tema fija valores Bigso predeterminados. No se implementa ahora una API ni mecanismo de overrides por usuario o tenant. La salida resuelta no impide esa evolución: CSS permite redefinir las propiedades semánticas en un selector o stylesheet de mayor precedencia. Cuando el requisito llegue, se deberá especificar cómo se aplican overrides validados, su contraste y precedencia respecto a `.dark`, `.light` y preferencias del sistema.

## Consecuencias

- El consumidor Spartan puede importar una única hoja de tokens Bigso y luego el CSS upstream Luma, respetando el orden requerido por el preset y las utilidades.
- El token genérico continúa disponible y no requiere que otros consumidores adopten Spartan.
- Cambiar un token canónico y regenerar el paquete actualiza de manera reproducible ambos exports.
- Los valores Spartan son estáticos en el artefacto por diseño; cambiar `--color-brand` en runtime no cambia automáticamente `--primary`. Runtime theming sigue viable mediante overrides semánticos explícitos que se diseñarán cuando exista ese caso de uso.
- El tema no altera la implementación upstream de Spartan ni amplía el catálogo de componentes.

## Criterios de cierre

1. El export `spartan-bigso.css` está generado por el script canónico y listado en `exports`, `files` y `sideEffects` del paquete.
2. El CSS incluye temas claro, oscuro y de preferencia del sistema, con semántica Spartan Bigso resuelta sin depender de importar `tokens.css`.
3. La instalación del artefacto en el runbook y su build de producción pasan; el runbook importa `spartan-bigso.css` y conserva intacta la hoja upstream Luma.
4. ADR, guía de uso y evidencia identifican los overrides runtime como fuera del alcance actual.
