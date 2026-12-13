# BIGSO Corporate Design System — Changelog

## 2.3 · 29 de noviembre de 2026

- **Decisión del 12 de diciembre de 2026:** los seis tokens del sidebar derivan de las superficies, textos, acento, borde y foco del tema activo. En claro usan la paleta clara; en oscuro usan la paleta oscura. Esta decisión reemplaza la excepción de sidebar oscuro fijo de ADR-0021.
- **Decisión del 10 de diciembre de 2026:** Lucide es el repertorio de iconos de interfaz. Angular usa Ng Icons según las recetas de Spartan. Se conserva el significado de cada acción y se comunica la selección mediante el componente.

- **Alineación del 7 de diciembre de 2026:** `input-default` declara una altura mínima de 44 px, coherente con la invariante global de áreas interactivas del sistema.

- **Aprobación del 6 de diciembre de 2026:** se ajustó `body-muted` a `hsl(215 20.2% 42%)` en claro y `hsl(215.4 16.3% 62%)` en oscuro para cumplir el mínimo de texto normal en las superficies opacas definidas y conservar jerarquía secundaria. Los fondos translúcidos requieren evaluación sobre su composición real.
- **Aclaración del 6 de diciembre de 2026:** se documentaron juntas la escala primitiva numérica para Tailwind/Spartan y la escala semántica, con sus equivalencias. Se mantienen los valores y nombres existentes.
- **Aclaración del 6 de diciembre de 2026:** `--duration-fast` se deriva de `motion.durations.fast` (`75ms`); se elimina el valor contradictorio de `150ms`.
- Se añadieron especificaciones canónicas para checkbox, radio, switch, select nativo, acordeón y paginación.
- Se definió fecha nativa como patrón base y se dejó el calendario personalizado como extensión sujeta a requisitos.
- Se aclararon dimensiones táctiles, estados, teclado, semántica accesible, comportamiento responsive, dark mode y movimiento reducido.


## 2.2 · 22 de noviembre de 2026

- Se corrigió el header de `/design-system`: Wordmark compact y un solo separador.
- Se completaron el mapa semántico Heroicons, los cuatro patrones de formularios complejos y los estados de foco por componente.
- Se reemplazaron colores inline de badges por tokens semánticos HSL para claro y oscuro.
- Se añadieron ejemplos HTML para grids responsive.
- Se añadió validación del contrato y exportación de tokens CSS con referencias resueltas, tipografía aplanada y modo watch.
- Se incorporó regresión visual Playwright del header y verificación funcional de navegación y descargas.
- Se aclaró que las listas de aceptación se marcan por implementación y que accesibilidad, contraste, responsive integral y límites de carga dependen de la app/API consumidora.

## 2.1 · 22 de noviembre de 2026

- Se aprobó `hsl(243.4 75.4% 58.6%)` (`#4F46E5`) como tono oficial de identidad y acción.
- Se definieron tokens globales de glass y un único orden de resolución para dark mode.
- Se incorporó el Wordmark compact oficial y se alinearon las fuentes descargables.
