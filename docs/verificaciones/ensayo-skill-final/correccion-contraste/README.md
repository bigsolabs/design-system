# Corrección de contraste en el consumidor independiente

El consumidor independiente usa los candidatos locales de UI y tokens del ensayo. El adaptador CSS ya enlazaba el fondo lateral con `--color-sidebar-surface`, pero omitía `--sidebar-foreground` y el alias que genera `text-sidebar-muted`. En claro, la marca y el grupo «Administración» heredaban el color de texto de la página sobre el fondo oscuro de la barra. Axe midió 1.01:1 en ambos casos.

El parche enlaza los roles de texto lateral al par corporativo existente `--color-sidebar-foreground` y `--color-sidebar-muted`. Para el texto secundario general retoma `--color-body-muted`, que es la asignación del adaptador Luma del ejemplo principal. El CSS del consumidor queda registrado en el [parche](contraste.patch).

Para comparar el mismo estado de interfaz se repitió la auditoría con `reducedMotion: 'reduce'` y dos cuadros de renderizado tras activar tema o diálogo. La lista oscura y el diálogo claro dejaron de mostrar los hallazgos transitorios reportados en la auditoría original antes de cambiar el CSS. La guía **Modern Web Guidance** sobre color y tema oscuro orientó el uso de roles existentes y la comprobación de los dos temas.

- Referencia estabilizada de ocho escaneos de lista y alta, 390 y 1280 px, en claro y oscuro. Axe encontró los dos nodos de la barra lateral clara. [Datos](contrast-before.json)
- La misma matriz después de corregir los alias arrojó cero violaciones. Axe mantuvo 10 observaciones indeterminadas de contraste y 16 observaciones ARIA indeterminadas, contadas con repeticiones entre escaneos. [Datos](contrast-after.json) · [Script](contrast-audit.cjs)
- Compilación de producción y recorrido funcional completo del consumidor aprobados. El recorrido incluye operaciones CRUD, foco, filtros, orden, paginación, escenarios vacíos y ausencia de desborde horizontal a 390 px. [Build](contrast-build.log) · [Recorrido](contrast-functional.log)

| Nodo de la barra lateral en claro, 1280 px | Antes, axe | Después, colores calculados |
| --- | ---: | ---: |
| Marca «BIGSO» (`strong`) | 1.01:1 | 17.55:1 |
| Grupo «Administración» (`.h-8`) | 1.01:1 | 8.46:1 |

Las relaciones posteriores se calcularon a partir del texto y el fondo que resolvió Chrome. El resultado cubre la matriz de ocho escaneos y las comprobaciones indicadas. [Relaciones y colores](sidebar-ratios.json) · [Script de cálculo](sidebar-ratios.cjs)
