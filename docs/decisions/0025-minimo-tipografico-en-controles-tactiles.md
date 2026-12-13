# ADR-0025: Tamaño mínimo de texto en controles táctiles

- **Estado:** Aceptado el 2026-12-09
- **Fecha:** 2026-12-07
- **Responsable:** Carlos Montes
- **Relacionados:** ADR-0003, ADR-0010, ADR-0013, ADR-0020

## Contexto

El token `typography.body-sm` define 14 px como tamaño base de `input-default`. `BigsoTextField` ya usa esa base y, tras revisar el perfil móvil del piloto, se añadió una regla CSS que eleva el texto a un mínimo de 16 px cuando `pointer: coarse`. La guía de formularios modernos recomienda al menos 16 px para evitar el zoom automático de Safari/iOS al enfocar campos menores; Playwright confirma la condición CSS con emulación táctil, pero no sustituye una prueba en Safari/iOS real.

El cambio no modifica el token compartido ni la tipografía de escritorio. Mantiene `body-sm` en 14 px y aplica un mínimo visual solo a los controles de texto en dispositivos táctiles.

## Propuesta

Añadir al contrato canónico de `components.input-default` una regla responsive: bajo `pointer: coarse`, el tamaño de fuente mínimo es `16px`. Mantener `typography.body-sm` (`14px`) como base y documentar la regla en la especificación del componente y su catálogo.

La alternativa es conservar 14 px en todos los dispositivos y retirar la regla de `BigsoTextField`; eso podría provocar zoom al enfocar el campo en iOS.

## Consecuencias esperadas de la opción propuesta

- Los controles de texto compartidos usan tipografía de al menos 16 px en dispositivos táctiles.
- Se conserva la escala tipográfica base de 14 px en escritorio y el token actual.
- Los consumidores que compongan campos fuera de `BigsoTextField` no reciben automáticamente esta regla.
- La prueba de navegador debe medir todos los campos en un contexto táctil; una comprobación en Safari/iOS real reforzaría la evidencia.

## Decisión ejecutiva

Aceptado por Carlos Montes el 2026-12-09: propuesta: `body-sm` de 14 px en escritorio y mínimo de 16 px en controles táctiles.
