# ADR-0018: Distribución de tokens a productos consumidores

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0003, ADR-0004, ADR-0009, ADR-0013, ADR-0014, ADR-0016

## Contexto

El contrato vigente en `brand` es la fuente normativa. El repositorio genera `dist/tokens.css` desde ese contrato; los componentes de `@bigso/ui` consumen sus propiedades CSS semánticas. El tarball actual de `@bigso/ui@1.0.1` no incluye la hoja de tokens, por lo que el consumidor debe generar y cargar los tokens por separado.

El piloto guarda otra copia del generador en `scripts/build-design-system-tokens.mjs`. La comparación estática del 2026-12-06 mostró que difiere de `tools/build-tokens.mjs` solo en las rutas predeterminadas y que los CSS ya presentes tenían la misma suma. Esa evidencia no demuestra que una ejecución futura mantenga la paridad. El límite está documentado en `docs/verificaciones/generadores-tokens.md` y en la guía de uso.

La decisión vigente permite esta separación en la prueba local; no define cómo recibirán los tokens un segundo producto ni cómo se versionarán respecto de los componentes compartidos. La publicación del paquete requerirá autorización separada según ADR-0016.

## Criterios de decisión

- El artefacto CSS debe poder consumirse sin ejecutar Angular y soportar los temas claro y oscuro.
- La fuente normativa continúa siendo `brand`; productos no deben mantener copias independientes del generador.
- La política debe considerar que cambios de valor en tokens pueden alterar la interfaz aunque su nombre no cambie.
- No publicar ni migrar otros productos mediante este ADR.

## Opciones consideradas

### Incluir `tokens.css` en `@bigso/ui` bajo una ruta de importación

Permite importar el CSS y los componentes desde el mismo paquete, y coordina su versión. El contenido CSS es framework-neutral, pero el paquete declara peers de Angular; consumidores que solo quieran tokens tendrían que instalar o resolver esos peers. Cambios de tokens y componentes compartirían release y checklist.

### Crear `@bigso/tokens` independiente de Angular

Permite distribuir los fundamentos sin Angular ni componentes, y versionarlos desde el contrato con peers de framework vacíos. Requiere ownership, SemVer, matriz de compatibilidad y gates de publicación para un paquete adicional. La compatibilidad entre tokens y Bigso UI debe registrarse y verificarse.

### Mantener generación o copia por producto

Conserva independencia de releases y no agrega otra dependencia. Mantiene la duplicación del generador, requiere sincronización manual por consumidor y no garantiza que todos carguen la versión más reciente.

## Decisión

Se recomienda distribuir el CSS generado como un paquete independiente `@bigso/tokens`, sin dependencias ni peers de Angular. `brand` conserva el ownership de las definiciones; `tokens.css` se genera durante el build del paquete y no se edita manualmente. Bigso UI declarará `@bigso/tokens` como peer **obligatorio**, porque sus estilos dependen de los tokens y no ofrecen una paleta alternativa. El host importa `@bigso/tokens/tokens.css` explícitamente una sola vez; Bigso UI no lo importa automáticamente ni elige o persiste el tema global. Así, productos que no usan Angular pueden consumir los fundamentos sin instalar Bigso UI.

Ownership: el paquete vive en `bigso-design-system/packages/tokens`, bajo coordinación del Responsable del sistema de diseño (ADR-0015). Carlos Montes asume provisionalmente ese rol. `npm view @bigso/tokens name version --json` devolvió `E404` el 2026-12-06: el registro no muestra metadatos para ese nombre en esta consulta. No lo reserva; debe volver a verificarse antes de preparar una publicación. El nombre sigue siendo candidato.

La versión de tokens será independiente de `@bigso/ui`. La matriz registrará la combinación exacta `@bigso/ui` × `@bigso/tokens`, versión del contrato fuente y versiones de Angular/Tailwind/Spartan usadas en el build/consumo. Separará versiones probadas de rangos declarados; no afirmará compatibilidad con pares no probados. Cada producto fija y actualiza sus versiones.

Política SemVer propuesta, porque los valores CSS son parte observable del contrato:

| Cambio | Incremento |
|---|---|
| Corregir una salida que se desviaba de un valor ya aprobado en `brand`, sin intención de rediseño | Patch |
| Añadir tokens o alias sin retirar ni cambiar la semántica existente | Minor |
| Renombrar o retirar tokens, cambiar su semántica o cambiar intencionalmente un valor existente con efecto visual | Major |

La aprobación habilita probar el **tarball real** generado desde `brand`: instalación, export `@bigso/tokens/tokens.css`, archivo incluido, import global en el piloto, retención tras optimización (`sideEffects`), orden con Tailwind/Spartan, ausencia de CSS duplicado y precedencia de `.light`, `.dark` y preferencia del sistema según ADR-0013. La salida debe reproducirse desde el contrato `brand`, no desde la copia del piloto. Se migrará solo el piloto, usando las versiones exactas de la matriz. La adición del peer obligatorio a `@bigso/ui` se valida con un tarball local reconstruido y un identificador de versión de prueba distinto del `1.0.1` existente; ninguna versión de prueba fija la versión pública inicial.

Si falla el gate, el rollback del piloto revierte el import y la dependencia de `@bigso/tokens` y restaura una sola ruta local conocida de generación. No se cargarán simultáneamente el paquete y la copia local. No se retirará el generador local hasta aceptar evidencia de la ruta nueva. Una publicación requiere autorización ejecutiva específica bajo ADR-0016.

Cada consumidor fijado debe actualizar explícitamente la versión de tokens para recibir correcciones; la matriz registra compatibilidad, no actualiza lockfiles. Antes de cualquier release del paquete, se añadirá su propio changelog y un checklist derivado del de ADR-0016. Aplican sus controles generales de versión, build de consumidor, matriz, changelog y autorización; los controles específicos de componentes (API, ARIA y mantenedor de componente) no aplican. Los controles propios del paquete de tokens verificarán versión/hash del contrato fuente, CSS generado reproducible, export e inclusión en tarball, `.light`/`.dark`/preferencia de sistema, import global del consumidor y retención tras optimización sin CSS duplicado. `CHANGELOG.md` actual sigue siendo el historial de `@bigso/ui`.

## Aprobación ejecutiva

- **Aprobado (2026-12-06):** crear `@bigso/tokens` independiente de Angular, generado desde `brand`, con peer obligatorio de `@bigso/ui`; el host importa `@bigso/tokens/tokens.css` explícitamente.
- **Aprobado:** ownership en `bigso-design-system/packages/tokens` bajo coordinación del Responsable del sistema; matriz de compatibilidad por pares exactos y política SemVer de este ADR.
- **Alcance habilitado:** implementación, tarball local y migración del piloto exclusivamente. No se autoriza publicar, deprecar `@bigso/ui-angular`, ni migrar otros consumidores.
- **Implementación local registrada (2026-12-07):** el piloto instala `@bigso/tokens@0.0.0-local` desde el tarball aprobado por ADR-0019 y `@bigso/ui@0.0.0-local`; el lockfile contiene ambos SRI y peers exactos. El import CSS del paquete aparece una sola vez y la copia local queda excluida de los assets de producción. `typecheck` y build de producción del piloto pasaron con la combinación exacta de la matriz. El par de tarballs también pasó `npm ci` estricto en un consumidor temporal mínimo con sus peers exactos. La evidencia no autoriza publicación, deprecación ni migración de otros consumidores. Ver [`docs/verificaciones/piloto-local.md`](../verificaciones/piloto-local.md).
- **Pendiente para publicación:** decidir la versión pública inicial, volver a verificar el nombre y obtener autorización ejecutiva específica bajo ADR-0016. Carlos Montes quedó asignado provisionalmente como Responsable del sistema.

## Consecuencias

- Productos con cualquier framework pueden consumir los tokens sin instalar componentes Angular.
- Los tokens y Bigso UI se versionan por separado; Bigso UI requiere el peer de tokens. Los tarballs locales fijan versiones exactas y la matriz limita la evidencia a pares probados; una política de rango público se decide al preparar un release.
- Carlos Montes coordina provisionalmente revisión, generación y procedencia como Responsable del sistema.
- Todo consumidor de Bigso UI debe instalar/resolver el peer requerido `@bigso/tokens`, incluso si todavía no importa el CSS; se debe documentar esa adopción y verificar conflictos de peers.
- Versiones fijadas no reciben correcciones automáticamente; cada producto debe actualizar su lockfile de forma explícita.
- El checklist de Bigso UI y el [checklist de tokens](../checklist-release-tokens.md) cubren sus respectivos releases; ambos requieren aprobación ejecutiva específica para publicar.
- La implementación no altera la fuente normativa, no publica paquetes y no migra consumidores distintos del piloto.
