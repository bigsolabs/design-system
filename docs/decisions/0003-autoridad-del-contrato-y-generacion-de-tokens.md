# ADR-0003: Autoridad del contrato y generación de tokens

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0001, ADR-0004

## Contexto

El espacio de trabajo contiene `bigso-corporate-design-system.contract.yaml`, su especificación Markdown, un historial de cambios y `build-theme.mjs`. El contrato declara que el build de tokens usa `js-yaml`, genera `src/assets/design-system/tokens.css` y permite que las clases explícitas `.dark` y `.light` prevalezcan sobre la preferencia del sistema. El generador disponible usa un parser propio, escribe `theme.css` junto al script y genera una regla `prefers-color-scheme`. Hay, por tanto, una diferencia sustancial entre el comportamiento declarado y el implementado. El ADR-0001 conserva copias de referencia en `inputs/baseline/`.

La auditoría encontró que el YAML, la especificación, el changelog y la skill en `brand/` son idénticos a los archivos de `mi-bigso-frontend/src/assets/design-system/sources/`; ambas copias indican v2.3 y fecha 2026-11-29. El prompt de agentes solo presenta una diferencia de espacios finales. El repositorio del piloto contiene un generador más reciente (`js-yaml`, entrada desde `sources/`, salida `tokens.css`) y la salida generada. Su página de Design System denomina canónicas a las fuentes descargables y el generador las consume. Esto prueba autoridad operativa dentro de esa aplicación, pero no determina la autoridad organizacional.

## Criterios de decisión

La salida de mi-bigso-frontend contiene 220 variables: colores, glass, espacios, radios, motion, sombras, tipografía y mapas tipográficos de componentes. No genera contenedores, bordes, fuentes, breakpoints, iconos, formularios ni estados; de componentes solo genera tipografía. Su CSS implementa las clases .dark y .light y el fallback del sistema, pero no configura localStorage[bigso-theme] ni la clase del documento. No produce un adaptador Spartan. El generador de brand cubre más tokens de componentes y contenedores, pero omite glass, produce otra ruta y solo aplica el modo oscuro del sistema. Ninguno satisface por sí solo todo el contrato ni la integración Spartan propuesta.

El contrato incluye css_custom_properties con alias como --glass-nav, --color-bg-primary, --font-sans y --space-1. ADR-0011 resolvió la discrepancia de espaciado: la escala numérica es primitiva y la semántica la referencia. La cobertura y emisión del resto de alias CSS sigue siendo una tarea de implementación del generador.

Tras aceptar este ADR, el generador `build-theme.mjs` de `brand` se actualizó para emitir las duraciones y easing estructurados, así como los modos `.light`, `.dark` y el fallback del sistema. El generador `bigso-design-system/tools/build-tokens.mjs` añade resolución recursiva de referencias, rechazo de propiedades contradictorias y salida de tokens para el consumidor. El piloto `mi-bigso-frontend` se sincronizó desde `brand` y la verificación de salida confirma los 257 tokens y el valor `--duration-fast: 75ms`.

- Mantener una sola fuente normativa para los valores corporativos aprobados.
- Generar resultados repetibles y validar referencias y comportamiento de temas.
- Mantener tokens independientes del framework y un adaptador separado para Spartan y Tailwind.
- Evitar contratos editables duplicados y CSS generado a mano.

## Opciones consideradas

### Declarar canónica la copia de este repositorio

Simplifica la propiedad de implementación, pero requiere una decisión explícita para trasladar la autoridad desde las ubicaciones actuales.

### Mantener canónica la copia operativa del piloto

`mi-bigso-frontend` ya genera sus tokens desde `src/assets/design-system/sources/`. Esta opción conserva el flujo operativo existente, pero requiere un mecanismo fiable de importación, versión y sincronización con este repositorio.

### Mantener la fuente canónica en una ubicación independiente

Evita que un producto sea propietario del contrato corporativo, pero requiere decidir dónde se aloja y cómo lo consumen el sistema y las aplicaciones.

### Mantener varias copias editables sin sincronización

Descartada como opción base porque crea fuentes que compiten y pueden divergir.

## Decisión

La fuente normativa de las definiciones de Bigso Design System es el contenido vigente en `/Users/cmontes/BIGSO/brand`, en particular el contrato corporativo v2.3 y su especificación, changelog y activos asociados. El usuario confirma que esa es la definición más reciente y debe prevalecer.

Las copias en `mi-bigso-frontend/src/assets/design-system/sources/` y `bigso-design-system/inputs/baseline/` son derivadas; deben mantenerse sincronizadas desde `brand` y no pueden redefinir el contrato. El generador es una herramienta de implementación, no una fuente normativa: debe ajustarse al contrato, no al revés.

Si otros archivos normativos vigentes en `brand` se contradicen entre sí, no se resolverá la discrepancia automáticamente; se registrará y se elevará para decisión. La discrepancia de espaciado identificada se resolvió con ADR-0011. La discrepancia de `--duration-fast` se resolvió con ADR-0012: `motion.durations.fast` es la fuente y vale `75ms`. El flujo local explícito de sincronización y generación quedó implementado; no se ejecuta automáticamente al cambiar `brand`.

## Consecuencias

- Los generadores y las salidas actuales no son normativos y deben evaluarse contra la fuente de `brand`.
- `mi-bigso-frontend` y `inputs/baseline/` no son fuentes independientes; sus actualizaciones deben derivarse de `brand`.
- Quedan habilitados el diseño del flujo de sincronización y la implementación de generadores conformes al contrato. No se debe mantener una salida que omita grupos o alias del contrato.
- `brand/theme.css` se genera con `node build-theme.mjs`. `tools/build-tokens.mjs` produce el CSS de tokens consumido por la biblioteca y el piloto. El piloto conserva una copia del generador con rutas locales distintas; no es una fuente normativa y debe seguir dando la misma salida mientras se consuma de esa forma.

## Aplicación y evidencia posterior

- `npm run sync:design-system` sincroniza las copias de `brand`, comprueba deriva, genera tokens y verifica la salida en este checkout. La revisión técnica confirmó que la secuencia coincide con los comandos declarados. En checkouts alternos se pasa la ruta con `--source` a los dos comandos de sincronización.
- El generador del sistema resuelve referencias, rechaza valores CSS inseguros y definiciones contradictorias, y contempla `glass` y `css_custom_properties`; genera 257 tokens en la verificación registrada.
- La copia del contrato del piloto coincide byte a byte con la de `brand`. El generador del piloto solo difiere en las rutas predeterminadas del contrato y la salida. Los CSS ya presentes en ambos checkouts tienen la misma suma SHA-256; los comandos, rutas y límites están registrados en `docs/verificaciones/generadores-tokens.md`. Esta comparación estática no verifica una regeneración desde cero.
- `build-theme.mjs` y `tools/build-tokens.mjs` tienen salidas y usos distintos (`theme.css` de marca frente a CSS de tokens de consumidores); no deben intercambiarse como artefactos. El segundo cubre `glass` y alias CSS adicionales. Se registra este límite para no tratar el generador de marca como la salida de tokens del paquete.

## Revisar esta decisión cuando

- El contrato normativo cambie de ubicación o formato.
