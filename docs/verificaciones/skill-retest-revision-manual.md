# Revisión de resultados indeterminados de axe

Implementación independiente del agente, build servido en 44527. Chromium, 375 y 1440 × 900, claro/oscuro, movimiento reducido. No se modificó la implementación ni el piloto.

## Contraste

Axe no pudo determinar el contraste de la cabecera/acciones de tabla móvil, cinco celdas detrás del diálogo y marca/grupo/enlace del sidebar detrás del overlay. Se revisaron los mismos nodos en el estado normal, sin overlay. En móvil se desplazó la región de tabla hasta hacer visibles las acciones. Se compusieron los fondos CSS efectivos en canvas y se calculó contraste relativo del texto sobre el fondo compuesto.

- Cabecera y cinco acciones de tabla, y cinco nombres de cliente: mínimo 17.06:1 en claro y oscuro.
- Marca del sidebar: 17.55:1. Enlace activo: 14.79:1. Etiqueta de grupo «Administración»: 8.46:1, con texto rgb(175,179,202) sobre rgb(23,23,45). Sidebar oscuro en ambos temas según ADR-0021.

Los pares medidos en cada combinación de ancho y tema no presentaron fallo de 4.5:1. La comprobación corresponde a los nodos indicados, sin hover, selección ni estados ajenos a los resultados de axe. El overlay no se trata como superficie de lectura para contenido modalmente oculto.

## Foco y aria-hidden

Con formularios y confirmación abiertos, la raíz `starter-admin` recibió `aria-hidden=true`. Se recorrieron seis Tab y seis Shift+Tab por diálogo y combinación de ancho/tema. Cada foco final observado quedó dentro del diálogo, nunca en un elemento `aria-hidden`. Los nodos CDK señalados son anclas de trampa de foco que redirigen la navegación, no controles de usuario. Escape cerró cada diálogo y devolvió el foco al disparador en los ocho recorridos. Esta prueba no equivale a escuchar VoiceOver ni demuestra todos los lectores/navegadores.

No se encontró un fallo reproducible en los casos revisados, por lo que no se cambió código. [Script y medidas](skill-retest/manual/manual.cjs) · [resultados](skill-retest/manual/manual-resultados.json) · [grupo](skill-retest/manual/grupo-detalle.json) · [captura móvil claro](skill-retest/manual/manual-375-light.png) · [captura escritorio oscuro](skill-retest/manual/manual-1440-dark.png).

La revisión usa Chromium automatizado con inspección de estilos y navegación de teclado; no sustituye la revisión humana con lector de pantalla. El gate global de evaluación del agente conserva pendientes la trazabilidad exacta de modelo/configuración y medición sistemática de duplicados/hardcodes, además del recorrido VoiceOver que corresponda.
