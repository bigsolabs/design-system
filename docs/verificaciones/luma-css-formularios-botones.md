# Candidato Luma — CSS, formularios y botones

Fecha de trabajo 2026-12-11, zona America/Bogota. Continuación del ensayo de [paquete completo](luma-paquete-completo.md), dentro de ADR-0031–0033. Código en copia aislada, consumidor independiente y evidencia persistida. Sin migrar piloto ni cambiar la biblioteca central.

## Estado por sección

| Sección | Resultado acreditado | Límite |
|---|---|---|
| Advertencias CSS | Resueltas en build de producción final, cero warnings/errores de CSS. Tooltip del sidebar compacto funciona por foco/Escape en LTR/RTL y ambos temas. | No declara soporte RTL integral ni elimina advertencias históricas de otros builds. |
| C03/C04/C05/C06/C07 — Forms | Contratos funcionales automatizados del candidato verificados en ocho combinaciones. APIs, adaptaciones y casos abajo. | No son una certificación a11y completa ni prueba de lectores de pantalla. No se anuncian como estables. |
| C01/C02 — Button/IconButton | Wrapper reutiliza Helm Luma, aliases compatibles, loading, teclado, foco y targets verificados en ocho combinaciones. | Faltan revisión humana final y auditoría a11y global del P0. |

Estas secciones quedan verificadas en el candidato para los casos enumerados. No se cierra el resto del P0 por extrapolación. Biblioteca central y piloto conservan sus APIs y artefactos anteriores.

## 1. Advertencias CSS

El diagnóstico encontró dos clases lógicas antiguas en la configuración de Tooltip, además de las clases físicas de Luma: `data-[side=left]:slide-in-from-end-2` y `data-[side=right]:slide-in-from-start-2`. Estas activaban utilidades de `tw-animate-css@1.4.0` con selectores inválidos como `[dir="ltr"]*`, sin el espacio del combinador descendiente. Las clases de Luma equivalentes por lado físico ya estaban presentes.

Se retiraron únicamente esas dos clases redundantes del candidato. No se editaron node_modules ni versiones, no se reemplazaron animaciones por una implementación propia. Se conservan los lados físicos del tooltip resueltos por Brain/CDK.

El build incremental aún conservaba las advertencias. Se limpió exclusivamente `.angular/cache` del consumidor temporal y se hizo explícita la detección de Tailwind: `source(none)` para utilities, más `@source "./"` para la aplicación y `@source "../node_modules/@bigso/ui/dist/fesm2022"` para el paquete instalado. Esto delimita las fuentes reales en un entorno que contiene también originales generados y artefactos de ensayos. No oculta errores del CSS efectivamente consumido. El build limpio final no contiene warnings/errores de CSS.

[Antes](luma-css-formularios-botones/consumer-build-con-advertencias.log), [después de Forms](luma-css-formularios-botones/consumer-build-forms-cierre.log) y [build final con botones](luma-css-formularios-botones/consumer-build-buttons.log). [Prueba Tooltip](luma-css-formularios-botones/css.spec.cjs) y [cuatro resultados](luma-css-formularios-botones/css-resultados.json). La prueba comprueba foco, visibilidad, superficie del tema y Escape, no todas las animaciones o posiciones RTL.

## 2. Formularios — API recomendada y adaptaciones

El consumidor usa Reactive Forms y las APIs reales exportadas por el candidato `HlmInputImports`, `HlmFieldImports`, `HlmLabelImports`, `HlmTextareaImports`, `HlmNativeSelectImports` y `HlmCheckboxImports`. Los FormControl y sus validaciones pertenecen a la aplicación. No se añade CVA propio indiscriminadamente.

| ID | Contrato aplicado | Evidencia |
|---|---|---|
| C03 Input | input nativo con hlmInput, required/readonly y FormControl; etiqueta y foco tras envío inválido. El wrapper anterior sigue emitiendo sin mutar value. | Nombre obligatorio no vacío (incluye espacios), correo inválido/corrección, solo lectura, disabled y host controlado en regresión. |
| C04 Field/Label | Recetas oficiales con IDs de ayuda/error y asociación automática al input. Error no visible al cargar y foco al primer control inválido tras envío. | aria-invalid, aria-describedby con referencias existentes y contenido correcto, IDs únicos y error que desaparece al corregir. |
| C05 NativeSelect | CVA oficial sobre select HTML nativo, opciones y selección controladas por Forms. Se añaden inputs required y aria-describedby que se reflejan en el select interno. | Placeholder deshabilitado, opción deshabilitada, vacío/error/foco, asociación ayuda/error, selección y disabled desde FormControl. |
| C06 Textarea | Receta oficial, con resize-y en lugar de resize-none para cumplir redimensionado vertical. Nota opcional, sin inventar una validación de negocio para ese campo. | Multilínea, resize vertical computado, readonly y disabled. El error se verifica en Field con controles que sí tienen validaciones. |
| C07 Checkbox | CVA oficial con etiqueta, estado mixto y disabled. Wrapper anterior conserva entradas controladas y emite checked/indeterminate. | Espacio, mixed→checked, modelo Forms, disabled y host histórico sin mutación de entradas. |

Adaptaciones EX01/EX03 registradas:

- `HlmField` limita `--destructive` al token canónico `--color-feedback-error-text` dentro del campo. Evita usar el color base de feedback como texto de error. No altera la paleta global ni los radios/sombras Luma.
- Input/Textarea/NativeSelect/Checkbox desactivan las transiciones con movimiento reducido. La hoja de tokens añade `transition-duration: 0.01ms !important`; por eso la comprobación acepta `transition-property: none` o esa duración efectiva, no exige una serialización CSS de `0s`.
- El arnés aplica min-height/min-width de 44 px según tipo de control. No se modifica el radio para conseguir el target.
- El formulario anuncia required visualmente y mediante atributos, usa novalidate para coordinar la validación explícita Angular y dirige el foco al primer error.

El select nativo de Chromium/macOS no cambia de opción con la secuencia de flecha usada inicialmente. Se comprobó el mismo resultado en un select sin framework. La prueba final usa escritura incremental `a` y Tab, que sí seleccionan Activo y actualizan Forms. No se reemplaza el comportamiento nativo para satisfacer la automatización.

### Pruebas Forms

Ocho recorridos en 375/768/1024/1440 × 1000, claro y oscuro, reduced motion. Se verificaron validación, nombre/correo, foco, ayuda/error, IDs, estados readonly/disabled, select requerido y teclado, checkbox mixto, resize, targets y ausencia de overflow horizontal. Contraste calculado entre texto de error y superficie Card real: mínimo **6.28:1**. Esta medición no cubre todos los pares cromáticos del P0.

[Script](luma-css-formularios-botones/forms.spec.cjs), [resultados](luma-css-formularios-botones/forms-resultados.json), [log](luma-css-formularios-botones/forms-tests.log), [error móvil oscuro](luma-css-formularios-botones/forms-error-375-dark.png), [formulario escritorio](luma-css-formularios-botones/forms-final-1440-light.png).

## 3. Button/IconButton — compatibilidad y Luma

BigsoButtonComponent conserva selector e inputs anteriores. Su botón interno usa HlmButton y el spinner de la biblioteca. La hoja de estilos propia del control deja de aplicarse, conservando únicamente reglas de layout del host para ancho completo. Las clases históricas se mantienen sin usarlas como una segunda dirección visual.

| API | Correspondencia real |
|---|---|
| variant primary | Helm default |
| variant secondary/ghost/destructive | Misma variante Helm correspondiente |
| size medium o md | Helm default |
| size large o lg | Helm lg |
| size sm | Helm sm |
| loading | Native disabled, aria-busy y spinner decorativo, nombre preservado |
| fullWidth | Host y botón ocupan el ancho disponible |
| ariaLabel/ariaExpanded/ariaControls/autoFocus/type | Se preservan bindings existentes |

Se aplica EX03 para targets ≥44 y movimiento reducido. La variante destructiva usa el token de texto de error por una variable scoped, sin nueva paleta. IconButton es composición con BigsoIconComponent decorativo, ariaLabel obligatorio en el ejemplo y la misma API de botón. No se crea otra clase pública.

Ocho recorridos verifican las cuatro variantes, cinco nombres de tamaño, Enter/Espacio, foco visible, targets, disabled, nombre y prevención de duplicado durante loading, recuperación tras finalizar y el icono con nombre. Contraste mínimo de texto destructivo sobre el fondo efectivo compuesto: **5.27:1**. No se declara con ello contrastada toda variante/estado hover del sistema.

[Script](luma-css-formularios-botones/buttons.spec.cjs), [resultados](luma-css-formularios-botones/buttons-resultados.json), [móvil oscuro](luma-css-formularios-botones/buttons-375-dark.png) y [escritorio claro](luma-css-formularios-botones/buttons-1440-light.png).

Las unitarias pasan **41/41 en nueve archivos**, incluyendo un nuevo caso de correspondencia de tamaños/variantes. Dos suites que ahora importan Brain requieren cargar `@angular/compiler` en el entorno unitario JIT. [Log](luma-css-formularios-botones/tests-buttons.log).

## 4. Distribución y regresión del candidato final

Artefacto `bigso-ui-luma-p0-buttons.tgz`, paquete completo `@bigso/ui@0.0.0-local`, SRI `sha512-d4pwMFKCP4evFIFwzj2dxvYBszftH0B0BlH+aeSzrXCMcBHenWkc8P/rwdP7T7rZk4O3Rc/AlWqAml/gsmQQ8g==`. Conserva el baseline de versiones de la prueba anterior, con Forms 22.3.0. No se amplían versiones ni se publica.

Pasaron build de biblioteca y consumidor, instalación y `npm ci` del consumidor con lockfile sin legacy-peer-deps/force, y diez regresiones de producción (375/768/1023/1024/1440 claro/oscuro). Incluyen menú, diálogo, tabla/paginación de muestra, loading, perfil y sidebar. [Regresión](luma-css-formularios-botones/regresion-buttons.log), [build](luma-css-formularios-botones/build-buttons.log), [pack](luma-css-formularios-botones/pack-buttons.json), [ci](luma-css-formularios-botones/ci-buttons.log).

[Fuentes y tarball finales](luma-css-formularios-botones/candidato-fuentes-y-tarball.tar.gz) y [SHA-256](luma-css-formularios-botones/manifest.json). El archivo conserva la biblioteca completa y consumidor, sin node_modules/dist intermedios, más tarballs de UI/tokens. Para reproducir, usar el esquema de instalación relativa del [ensayo anterior](luma-paquete-completo.md#evidencia-y-reproducción). El tarball UI final queda junto a la carpeta consumidor y el de tokens debe situarse en la ruta histórica que usa su lockfile. Los scripts de navegador conservan el path local de resolución de Playwright y requieren adaptarlo en otro equipo.

## Pendientes que no se convierten en nuevos entregables

Tarjetas/Badge/Alert y sus variantes/contrastes, contratos de navegación/overlays restantes, DataTable/bloques B03–B08, CRUD L03, catálogo generado y herramienta de catálogo, a11y completa/lector y aceptación ejecutiva siguen abiertos. La fuente central y el piloto no han recibido el candidato. No se promueven componentes a Estable ni se afirma P0 terminado.
