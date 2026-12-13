# ADR-0032 — Luma y excepciones corporativas explícitas

- Estado: Aceptado por Carlos Montes el 2026-12-11.
- Responsable: Carlos Montes.
- Sustituye: ADR-0030 en la elección de estilo.
- Relacionados: ADR-0003, 0013, 0021–0025, 0029 y 0031.

## Decisión

Luma es la base de las recetas Helm de Spartan. Se conservan sus radios, bordes, sombras y composición visual por defecto. No se trasladan ajustes Maia ni se restaura la geometría del HTML corporativo por semejanza visual. La selección de Luma es ejecutiva y no requiere otra comparación para volver a elegir.

La implementación del catálogo adoptó Luma el 2026-12-12 conforme a ADR-0035. Este ADR no certifica por sí mismo la disponibilidad ni la compatibilidad de cada receta Luma en otros consumidores; se verifican contra la versión aprobada.

## Registro cerrado de excepciones iniciales

| ID | Excepción | Fuente y límite |
|---|---|---|
| EX01 | Paleta corporativa clara/oscura y roles semánticos | Valores derivados del YAML vigente de `brand`. Incluye estados, contraste y foco. El sidebar usa los colores del tema activo según ADR-0040; sin colores locales nuevos. |
| EX02 | Identidad y tipografía | Recursos de marca originales, Inter y JetBrains Mono para código según `brand`. No implica heredar radios o sombras corporativos. |
| EX03 | Accesibilidad e interacción | Targets mínimos de 44×44 sin solapamiento, separación mínima corporativa aplicable, foco visible, contraste AA, movimiento reducido y texto mínimo de control táctil según ADR-0025. Se adapta solo la propiedad necesaria para cumplir. |
| EX04 | Selección y fecha nativas | Select y date nativos por defecto conforme al contrato. No crear un control personalizado para aproximarlo a una captura. |
| EX05 | Iconografía | Lucide mediante Ng Icons según ADR-0029 y versión acreditada. Recursos de marca no se sustituyen por iconos. |

EX01 conserva los roles de foreground destructivo y primario aceptados en ADR-0022/0024. No habilita conservar todos los estilos de sus implementaciones anteriores. Las superficies promocionales de ADR-0023 quedan fuera del P0 y no se migran automáticamente.

Cualquier excepción adicional requiere ficha con propiedad concreta, razón, fuente, alcance y prueba. Si cambia el contrato, identidad o decisión ejecutiva se solicita aprobación. Una corrección técnica para cumplir EX03 se registra con evidencia, sin convertirla en una nueva dirección estética.

## Aceptación

Por cada pieza, registrar origen Luma, versión, diferencias exactas y EX aplicable. Comprobar temas, overlays, estados y responsive. Sin overrides cosméticos sin ficha. Las capturas Maia se conservan como historia y no son baseline Luma.
