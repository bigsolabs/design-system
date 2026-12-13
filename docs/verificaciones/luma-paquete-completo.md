# Recetas P0 Luma y consumo del paquete completo

Fecha 2026-12-11. Alcance de este paso: completar el cotejo de recetas restantes, integrarlas en un candidato aislado del paquete completo y probar su consumo. No migrar el piloto, no ampliar el catálogo P0. La biblioteca central tampoco se modifica en este ensayo.

## Resultado

**Candidato completo `@bigso/ui@0.0.0-local` construido, empaquetado, instalado y probado.** Conserva exports y componentes históricos, incluidas las piezas de charts y carrusel y sus peers. Ya no se trata del paquete pequeño `@bigso/luma-probe`. El candidato incorpora las recetas P0 Luma y sus dependencias internas, con cambios limitados documentados abajo.

Esta prueba cierra el cotejo/disponibilidad de recetas y el ensayo técnico del paquete completo para la combinación registrada. No cierra todos los contratos funcionales de componentes, los bloques B03–B08, L03, accesibilidad integral ni el objetivo P0. Una API que existe en este candidato no se anuncia como disponible en el checkout central ni en el piloto.

## Recetas y APIs reales comprobadas

Origen `@spartan-ng/cli@1.10.0`, configuración `style: luma`, Brain 1.11.2 y licencia MIT conservada. El generador oficial se ejecutó sobre un Tree temporal sin sus tareas automáticas de instalación. Los imports entre recetas se volvieron relativos.

| Sección | Contratos P0 | Recetas incorporadas / decisión |
|---|---|---|
| Campos y Forms | C03/C04/C05/C06/C07 | Input, Field, Label, Textarea, Native Select y Checkbox. HlmFieldImports/HlmLabelImports/HlmTextareaImports/HlmNativeSelectImports/HlmCheckboxImports exportados por la raíz del candidato. Select conserva HTML select nativo y usa CVA oficial. |
| Acciones y feedback | C01/C02/C13/C14/C17/C27/C29 | Button, Card, Badge, Dialog, Alert y Skeleton Luma. Primitivas exportadas. IconButton sigue siendo composición, sin clase nueva. |
| Navegación y datos | C19/C24/C25/C26 | Dropdown Menu, Breadcrumb, Pagination básica y Table oficiales. Sin submenús nuevos en el ejemplo ni selección masiva. |
| Shell | C31/B01/B02/L01 | Sidebar Luma con Sheet/Separator/Tooltip/Collapsible/Utils como dependencias internas. Consumo mediante BigsoAdminLayoutComponent público. No se expone todo Sidebar automáticamente. |
| Compatibilidad | C35 y APIs anteriores | BigsoLinkComponent y menú de perfil preservados. Alias BigsoMaiaCardImports conservado. Wrappers existentes aún tienen estilos propios, no se certifican como Luma por compilar con el candidato. |

## Ajustes limitados del candidato

1. Se añade peer y dependencia de desarrollo `@angular/forms: 22.3.0` para las recetas oficiales de selección/checkbox. Coincide con Angular del consumidor, no amplía el rango soportado.
2. El primer build reveló que la receta Pagination completa exporta dos componentes numerados que importan Select personalizado. Se excluyeron esas exportaciones de la entrada local de paginación porque P0 requiere anterior/siguiente/actual/total y select nativo. Las fuentes generadas originales se conservan en evidencia. No se incorporó otro control público ni se reimplementó la paginación numerada.
3. La copia de TextField emite valueChange sin asignar this.value. La copia de Checkbox emite cambios sin asignar this.indeterminate. Se ajustaron dos expectativas de las pruebas que antes exigían mutación. El consumidor prueba un host que actualiza explícitamente ambas entradas.
4. El Sidebar preserva service/token locales con sus comportamientos existentes. Se alinea mobileBreakpoint a `1023.98px` y se cambian las condiciones responsive md→lg de sus recetas para que escritorio comience en 1024. El ensayo incluye 1023 y 1024. Cambiar únicamente la media query habría sido insuficiente.
5. Se mantiene el adaptador de paleta del ensayo previo, radio base oficial `0.625rem` y EX03 en los controles de muestra. No se añaden colores ni radios corporativos nuevos.

No se cambió el ConfirmDialog nativo usado por IAM, no se eliminaron wrappers ni se declararon nuevos nombres conceptuales como exports reales.

## Validación ejecutada

| Comprobación | Resultado y límite |
|---|---|
| Biblioteca completa | Compilación parcial Angular, FESM y DTS correctos. Ng-packagr advierte condiciones de export de raíz ya declaradas que sobrescribe al generar dist. Se conserva salida original en log. |
| Pruebas unitarias | 9 archivos, 40 pruebas pasan. Incluyen contratos, perfil, botón, enlaces y Forms. No son 40 pruebas nuevas ni cobertura completa de las recetas añadidas. |
| Empaquetado | Tarball del paquete completo desde la raíz, con los paths de distribución existentes y aviso MIT. SRI `sha512-iazztqCMjlAoCrt01v7yz5O1isLGMxexCCYDKx0az5RtJ8saf04vdP9Wz6hYNvM2jmJC5iwKDYBxmP5fzi9e8w==`. |
| Instalación independiente | `npm install --ignore-scripts --offline --no-audit --no-fund`, seguido de `npm ci` con esos flags, sin legacy-peer-deps/force y con lockfile del consumidor. Node_modules propio, no symlink al paquete ni alias de fuente. |
| Peers | `npm ls` termina en cero. Angular/Core/Forms/CDK 22.3.0, Brain 1.11.2, Ng Icons/Lucide 32.0.0, Tailwind 4.3.5, TS 6.0.3, RxJS 7.8.2, TanStack 0.16.0 y Embla 8.6.0/Angular 22.0.0 conservados. Node 22.22.3. |
| Producción | AOT del consumidor correcto. Tailwind detecta clases en el FESM instalado con @source. El ensayo de navegador usa este build estático. |
| Chromium | 10 recorridos completos, 375/768/1023/1024/1440 × 1000, claro y oscuro, reduced motion. Sin pageerror ni overflow global horizontal. |
| Forms | Envío vacío, error y foco en primer campo, corrección, nota multilinea, select nativo con Forms, checkbox por Espacio, confirmación con Enter y eliminación del error. |
| Interacciones | Menú por teclado y opción deshabilitada, selección y retorno de foco. Orden anunciado con aria-sort. Extremos de paginación. Dialog con Enter, foco contenido inicial, Escape y retorno. |
| Compatibilidad | TextField/Checkbox controlados por host. Loading conserva nombre, aria-busy y bloqueo; finalización recupera acción. Perfil emite intención sin servicios de producto. |
| Shell | Drawer modal bajo 1024 con Escape y retorno. Navegación visible desde 1024. Un main. No se certifica todo el contrato de scroll o colapso del shell. |

La tabla del arnés invierte aria-sort y la paginación cambia estado local. No representa el CRUD ni acredita una API nueva de orden/paginación en BigsoTableComponent o B05. Son pruebas de las primitivas sobre las que se construirá ese contrato.

## Advertencias y pendientes concretos

- El build del consumidor emite advertencias `css-syntax-error` para algunos selectores direccionales generados por las recetas y Tailwind (`[dir="ltr"]*` / `[dir="rtl"]*`). Los recorridos LTR anteriores pasan, pero no hay validación RTL. Se conserva el log y debe resolverse o delimitarse explícitamente antes de declarar las piezas listas. No se ocultan advertencias ni se amplía el objetivo a internacionalización completa.
- Faltan integración de Button wrapper con la receta Luma y tamaños sm/md/lg compatibles, variantes semánticas de Badge/Alert y los estados/targets de cada pieza. La captura muestra estilos propios en el bloque de compatibilidad, deliberadamente preservados.
- Faltan contratos controlados de Table/DataTable y bloques B03–B08, CRUD L03, catálogo generado, pruebas a11y completas y revisión ejecutiva Luma. No se convierten pruebas de primitivas en certificado de esos entregables.
- La receta Field y los controles Forms compilan y funcionan, pero todavía requieren completar readonly/disabled/error, unicidad/relaciones de IDs y lector de pantalla por contrato. El hecho de usar la receta oficial no acredita automáticamente esos requisitos.

## Evidencia y reproducción

[Build biblioteca](luma-paquete-completo/build.log), [primer diagnóstico](luma-paquete-completo/build-inicial.log), [unitarias](luma-paquete-completo/tests.log), [build consumidor y advertencias](luma-paquete-completo/consumer-build.log), [npm ci](luma-paquete-completo/ci.log), [peers](luma-paquete-completo/peers.json), [pack/SRI](luma-paquete-completo/pack.json), [10 resultados](luma-paquete-completo/resultados.json), [prueba navegador](luma-paquete-completo/prueba.cjs), [cambios candidatos](luma-paquete-completo/cambios-candidato.json), [fuentes y tarball](luma-paquete-completo/candidato-y-consumidor.tar.gz), [SHA-256](luma-paquete-completo/manifest.json).

[Móvil oscuro](luma-paquete-completo/page-375-dark.png) · [Escritorio claro](luma-paquete-completo/page-1440-light.png) · [Diálogo móvil oscuro](luma-paquete-completo/dialog-375-dark.png).

El entorno original está en `/private/tmp/bigso-luma-p0-completo`. La evidencia archivada incluye biblioteca completa, fuentes generadas, consumidor/lockfile y tarballs de UI/tokens. Para reconstruir en otra carpeta, colocar el tarball de tokens en `../bigso-luma-viabilidad/tokens/` relativo a la carpeta raíz extraída (ruta histórica esperada por el lockfile). Luego `npm ci --ignore-scripts` en consumidor y `npm run build`. Servir `dist/admin-starter/browser`. El script de navegador debe resolver Playwright de una instalación propia en vez del path de este equipo. No es aún el runbook portable definitivo de P0.

La biblioteca temporal utiliza herramientas de build instaladas previamente. La prueba limpia es la del consumidor del artefacto completo. Fuentes centrales y piloto se comprueban contra los hashes de la auditoría anterior, sin cambios. Ningún paquete fue publicado ni el piloto migrado.
