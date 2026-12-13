# ADR-0024: Contraste del botón primario en modo oscuro

- **Estado:** Aceptado el 2026-12-09
- **Fecha:** 2026-12-07
- **Responsable:** Carlos Montes
- **Relacionados:** ADR-0003, ADR-0013, ADR-0019, ADR-0020

## Contexto

El contrato canónico define `components.button-primary.textColor` como blanco para ambos temas. En tema oscuro, `colors_dark.brand` es `hsl(234.5 89.5% 73.9%)` y el hover es `hsl(229.7 93.5% 81.8%)`. El cálculo WCAG da **2,99:1** y **1,99:1** respectivamente con texto blanco, por debajo de 4,5:1 para texto normal. La implementación vigente de `BigsoButtonComponent` obtiene un foreground oscuro mediante `colors_dark.surface`, lo que alcanza contraste suficiente pero contradice el contrato fijo blanco. Se requiere un token semántico explícito para resolver esa contradicción y mantener el soporte de ambos temas de ADR-0013.

El tema claro conserva contraste suficiente con texto blanco: `colors.brand` con blanco da 6,30:1. El token oscuro de acción es también color de enlaces y foco, así que oscurecerlo globalmente para corregir solo los botones cambiaría otros usos.

## Decisión propuesta

Agregar el token semántico `brand-action-foreground` a ambos temas, con valores iniciales:

- Claro: `hsl(0 0% 100%)`; contraste 6,30:1 sobre `brand`.
- Oscuro: `hsl(228.6 84% 4.9%)` (el valor existente de `colors_dark.surface`); contraste 6,75:1 sobre `brand` y 10,13:1 sobre `brand-hover`.

Actualizar `components.button-primary.textColor` para referenciar ese token y mapearlo al custom property `--color-brand-action-foreground`. `BigsoButtonComponent`, la variante primaria de `BigsoLinkComponent` y las CTA de `BigsoSiteHeaderComponent` consumen el custom property para texto cuando usan fondo de marca. El foreground propuesto conserva el color que la implementación ya obtiene indirectamente en oscuro; el nuevo nombre explicita el rol y alinea el contrato con el componente. El fondo, su hover y los demás usos de `colors_dark.brand` conservarán sus valores. Validar ambas combinaciones después de regenerar CSS, en el componente y en el piloto.

## Alternativa

Definir tokens de fondo primario oscuros, separados de `colors_dark.brand`, que mantengan blanco como foreground. Conserva la convención de botón blanco, pero añade colores de acción paralelos, modifica el aspecto del control y requiere revisar si existe una necesidad distinta de hover/activo. No se recomienda hasta demostrar que el foreground oscuro incumple una dirección visual explícita.

## Consecuencias esperadas

- El botón primario conserva el tono de marca y alcanza contraste AA en ambos temas y estados normales/hover.
- Se añade un token semántico fuente en `brand`; el CSS generado, la biblioteca y su evidencia de contraste deben actualizarse.
- No cambia el color de enlaces, foco ni otras apariciones de `colors_dark.brand`.
- La aceptación no autoriza publicar paquetes.

## Criterios de aceptación

- YAML, Markdown, propiedades CSS generadas y catálogo reflejan el token por tema sin contradicciones.
- Texto y contenido gráfico del botón alcanzan contraste mínimo aplicable en claro/oscuro, incluyendo hover.
- `BigsoButtonComponent` y el piloto demuestran el valor calculado en ambos temas.
- El generador valida que la propiedad CSS deriva del YAML canónico.

## Decisión ejecutiva

Aceptado por Carlos Montes el 2026-12-09: `brand-action-foreground` por tema, manteniendo fondos de marca; se aplica a acciones primarias y CTA de `@bigso/ui` que usen esa superficie.
