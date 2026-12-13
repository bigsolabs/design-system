# Ensayo independiente de la skill BIGSO UI

**Resultado final: aprobado dentro del alcance del ensayo.** La evaluación del 12 de diciembre de 2026 en `/private/tmp/ensayo-skill-p0-final`, asignada a `gpt-6.2-sol`, completó instalación estricta, build Angular, recorrido funcional completo en Chromium y ocho barridos axe estabilizados sin violaciones. Se corrigieron dos contrastes reales del sidebar claro (marca 17.55:1 y etiqueta de grupo 8.46:1). Las observaciones axe indeterminadas permanecen registradas como límites de automatización. La revisión visual y VoiceOver de Carlos corresponde al ejemplo P0 principal; no se ejecutó VoiceOver separado en este consumidor independiente. Este informe valida la skill y el escenario probado; no implica publicación ni compatibilidad universal.

Los errores de instalación y de aserciones descritos abajo son intentos diagnósticos iniciales, ya resueltos o sustituidos por las verificaciones finales documentadas en este mismo informe. Se conservan para trazabilidad, no como estado vigente del gate.

## Artefactos e instalación

| Tarball en `/private/tmp/bigso-integrado-validacion/artifacts` | Versión | SHA-256 |
| --- | --- | --- |
| `bigso-ui-p0-luma-accesible.tgz` | `0.0.0-local` | `3dafa5760eae87cb7fcb892b812082c0948f9a4c1dab4c98d8e85d1e570e4c06` |
| `bigso-tokens-p0.tgz` | `0.0.0-local` | `353da359f221c8caac2db965fdd9a92b07747aa0720af8ed7afe1489c2913500` |

- `fnm exec --using=22.22.3 node -v` devolvió `v22.22.3`.
- `npm install --offline --no-audit --no-fund` falló con `ENOTCACHED` para `@angular/build`. Otro caché devolvió `ERESOLVE` con `@angular/cdk@undefined`. Dos procesos de instalación se solaparon durante la recuperación y fallaron con `ENOENT` y `MODULE_NOT_FOUND` para `esbuild/install.js`.
- `fnm exec --using=22.22.3 npm ci --cache /private/tmp/bigso-pilot-npm-cache --offline --no-audit --no-fund` instaló 317 paquetes, sin `--force` ni `--legacy-peer-deps`. `npm ls @bigso/ui @bigso/tokens @angular/core @spartan-ng/brain --depth=0` confirmó ambos candidatos locales, Angular `22.3.0` y Brain `1.11.2`.
- `fnm exec --using=22.22.3 npm run build` pasó en producción, antes y después del ajuste del grid del consumidor. El build final generó 597.64 kB de JS principal y 109.28 kB de CSS. [Build final](build.log).
- `python3 -m http.server 4179 --bind 127.0.0.1 --directory dist/admin-starter/browser` requirió ejecución fuera del sandbox para abrir el puerto. `fnm exec --using=22.22.3 node browser-check.cjs` usó Playwright disponible localmente y Chrome instalado. [Script](browser-check.cjs) · [Resultado](browser-check.log).

## Qué acreditó Chrome

- Shell con un único `main`, tabla con nombre accesible y cinco filas iniciales. El fondo computado cambió de `rgb(248, 250, 252)` a `rgb(15, 23, 42)` mediante los tokens servidos en CSS de producción.
- Alta con formulario Helm, validación sin cerrar, foco en el primer campo inválido y selección de estado. Escape cerró el borrador y conservó los datos.
- Detalle, edición con ID conservado, cancelación de borrado con Enter sobre el control seguro y confirmación de borrado con retorno al punto seguro del shell.
- Extremo inicial de paginación deshabilitado. Tras tres clics en Siguiente, el script esperaba que se deshabilitara y obtuvo `false`. Falta aislar si se trata de sincronización del assertion, del estado del host o del componente. Los pasos posteriores del script quedaron sin acreditar, incluidos orden, filtros, otros extremos y ajuste de página, carga, error/reintento y vacío.
- A 390 px, el primer build midió 511 px de ancho de documento. El ajuste del grid del host dejó el exceso visible en la tabla y sus descendientes dentro del contenedor de desplazamiento. El diagnóstico posterior verificó la geometría de los elementos, sin repetir la aserción global de ancho. [Diagnóstico móvil](mobile-check.log).
- Quedan pendientes VoiceOver, contraste medido, pruebas completas de teclado, overlay móvil y recorridos en los dos temas.

## APIs, estilos y documentación

- Compilaron los cuatro bloques exigidos y los imports Helm de botones, diálogo, campo, input, selector y textarea desde `@bigso/ui`. No se reportaron errores de importación o de tipos durante el build. El toolbar usa `value`, `statusOptions` y `filterChange`. La tabla pagina desde 1. Para el diálogo se consultaron las firmas de Brain heredadas para `state`, `autoFocus`, `restoreFocus` y `closed`.
- La salida de acciones de fila solo aporta `id` y `action`. El host captura el elemento enfocado cuando es utilizable y emplea un punto seguro en el encabezado de la colección como respaldo. El foco seguro tras confirmar el borrado sí se verificó. El retorno exacto tras todas las demás acciones de menú no quedó acreditado.
- El paquete de tokens exporta los valores de marca. El consumidor enlazó los roles semánticos de Luma con un `@theme inline` propio, dado que el tarball UI no trae una hoja semántica importable. La guía de uso presenta la integración CSS bajo el título Maia y remite a un adaptador de la aplicación. El consumidor también tuvo que añadir `@source` sobre el FESM para generar las utilidades.
- El consumidor no añadió colores numéricos, radios propios ni copias de tokens. El CSS local solo contiene aliases de roles, composición de grid/flex y el mínimo de interacción con tokens. `0` y `1fr` son valores estructurales del grid, y cinco filas es una decisión explícita del contrato. La tipografía corporativa no quedó acreditada.

## Reintento dirigido dentro del ensayo

El usuario autorizó una repetición adicional con modelo identificado; esta evaluación quedó asignada a `gpt-6.2-sol`. No se observó ni registró un ajuste de razonamiento desde la sesión. El reintento descrito abajo fue el único intento adicional dentro de este ensayo.

## Verificación funcional final del consumidor

Después del resultado parcial se aisló el fallo de orden: tras paginar, el consumidor sí cambia a descendente y el primer fallo era una lectura sin esperar la actualización de Angular. El recorrido integral se repitió con esperas explícitas para `aria-sort`, el botón de extremo de página, el conteo filtrado y la región con nombre del estado de carga. También se corrigieron dos expectativas del guion: el texto normativo es «No se encontraron resultados» y `aria-busy` existe en región y tarjeta.

Con esos ajustes, el script completo pasó en Chromium: shell y ambos temas, alta y validación con foco, Escape, detalle, edición con ID estable, borrado y retorno de foco, paginación/extremos, orden, búsqueda, filtro, cero resultados, limpiar, carga, error/reintento, vacío/crear, y ancho de documento 390 px. [Script corregido](browser-check.cjs) · [log](browser-check-fixed.log). Los fallos iniciales fueron del guion de sincronización/selección, no defectos observados de la API en esos casos.

## Axe final en el consumidor independiente

La auditoría inicial sin estabilizar tema/overlay había marcado contraste en el grupo de navegación. Se identificaron dos fallos reales en tema claro: la marca y la etiqueta de grupo lateral heredaban el texto de página sobre fondo oscuro (1.01:1). El [parche de aliases semánticos](correccion-contraste/contraste.patch) asigna `--color-sidebar-foreground` y `--color-sidebar-muted`; las mediciones resultaron 17.55:1 y 8.46:1.

Con `prefers-reduced-motion` y dos cuadros de render tras cambios de tema/diálogo, se repitió la misma matriz de ocho escaneos (lista/alta, 390/1280, claro/oscuro). Axe no reportó violaciones. Conservó 10 observaciones indeterminadas de contraste y 16 indeterminadas ARIA, con repeticiones; permanecen visibles como límite de la automatización. Build y recorrido funcional completo también pasaron tras corregir esperas y selectores del guion. [Informe y límites](correccion-contraste/README.md).

El ensayo independiente asignado a `gpt-6.2-sol` queda acreditado para instalación, build, uso del catálogo, composición funcional y automatización enfocada. No se ejecutó VoiceOver separado sobre esa implementación; la aceptación manual de VoiceOver de Carlos aplica al ejemplo P0 principal, cubierto por el criterio humano. El resultado del ensayo sirve como prueba de la skill, no como compatibilidad universal del paquete.
