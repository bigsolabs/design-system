# ADR-0030 — Maia como estilo base de Spartan

**Sustituido el 2026-12-11 por [ADR-0032](0032-luma-y-excepciones-corporativas.md). Luma es el estilo vigente. Maia y sus pruebas se conservan como historia.**

- **Estado** Aceptado por delegación de Carlos Montes
- **Fecha** 2026-12-10
- **Relacionados** ADR-0003, ADR-0013, ADR-0025 y ADR-0028

Se elige Maia para el código Helm que se incorpore a Bigso. La [documentación de Spartan](https://spartan.ng/documentation/styles) selecciona el estilo mediante `components.json`. El estilo controla radios, bordes y sombras de las recetas. Los colores y la tipografía provienen de `brand`. Las excepciones de marca y las adaptaciones de accesibilidad se documentan por pieza.

Se compararon los estilos de Spartan CLI 1.10.0 con la misma paleta Bigso. Con el mismo radio base, las tarjetas de Maia midieron 18 px frente a 26 px de Luma. El contrato existente usa 16 px en sus tarjetas glass. Maia presentó un borde de campo visible en ambos temas. Luma dio mayor peso a la sombra de tarjeta y usó borde transparente sobre un relleno de campo más fuerte. Mantener una silueta próxima a Bigso y una distinción de campo explícita pesó más en la elección.

La prueba presenta botón, campo y tarjeta con el mismo contenido. Las capturas [clara](../propuestas/tailadmin-angular-reference/screenshots/comparacion-maia-luma-light.png) y [oscura](../propuestas/tailadmin-angular-reference/screenshots/comparacion-maia-luma-dark.png) documentan la comparación. El layout administrativo se valida por separado contra la receta de sidebar y sus regiones una vez integrado. La comparación visual no acredita accesibilidad ni soporte del catálogo completo.
