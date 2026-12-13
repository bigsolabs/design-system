# ADR-0034 — Catálogo integral de componentes Spartan en Bigso UI

- Estado: Aceptado por Carlos Montes el 2026-12-12.
- Responsable: Carlos Montes.
- Relacionado: ADR-0029, ADR-0032, ADR-0033, ADR-0035 y ADR-0036.

## Contexto

El catálogo de componentes no debe ser una reconstrucción parcial. Carlos descargó el repositorio oficial de Spartan en `/Users/cmontes/BIGSO/beta-lab/spartan` y aprobó reutilizar su catálogo completo, sus ejemplos y sus explicaciones dentro del runbook de Bigso UI.

## Decisión

Tomar como fuente el repositorio oficial Spartan en la etiqueta `v1.11.2`, que coincide con el baseline aprobado. Integrar en la aplicación de desarrollo de Bigso UI los 65 componentes del catálogo, sus demos oficiales, snippets y contratos Brain/Helm generados por Spartan. El catálogo y la aplicación siguen dentro del repositorio Bigso UI y fuera del paquete publicable. Se mantienen Spartan Luma y el tema Bigso autónomo de [ADR-0036](0036-tema-spartan-bigso-autonomo.md), además de la navegación/documentación en español.

Se permite adaptar imports y nombres de APIs únicamente cuando lo exige el paquete público Bigso UI o el baseline aprobado. Se registra cada diferencia; la implementación de Spartan conserva su comportamiento. Los ejemplos deben compilar como consumidor de `@bigso/ui`, no depender de rutas internas del checkout Spartan.

La inclusión del catálogo no amplía el alcance a Blocks, Layouts, plantillas, migración del piloto ni publicación. El checkout descargado de Spartan es fuente de lectura y no se modifica.

## Consecuencias y límites

- El runbook muestra las 65 fichas y sus 524 demos compilables, datos de API Brain/Helm, código de uso y enlaces a documentación/fuentes oficiales.
- `@bigso/ui` exporta los componentes Spartan que faltaban para consumir las demos y distribuye Luma mediante una ruta CSS pública.
- El runbook requiere las dependencias que usan los ejemplos oficiales; sus versiones quedan fijadas en el lockfile.
- El build y la revisión de una ficha en claro/oscuro prueban que el catálogo está integrado y navegable. No significan que cada estado de cada demo haya recibido una revisión manual individual ni constituyen una declaración de conformidad de accesibilidad.
- El preset oficial importa `tw-animate-css` 1.4.0. Se usa una copia con licencia conservada y el combinador descendiente corregido en sus selectores direccionales; las animaciones se mantienen y el build queda sin las advertencias CSS detectadas.

## Criterio de cierre de esta entrega

65 fichas visibles, 524 demos incluidas como fragmentos diferidos, datos de API y enlaces de procedencia, instalación desde lockfile y build de producción exitoso. Validación visual representativa de Accordion en ambos temas. La revisión manual exhaustiva de interacciones por ejemplo es una actividad posterior y separada.
