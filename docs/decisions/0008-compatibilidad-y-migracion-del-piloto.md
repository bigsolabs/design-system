# ADR-0008: Compatibilidad funcional y migración del piloto

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0002, ADR-0004, ADR-0007

## Contexto

El usuario indicó evolucionar y renombrar `@bigso/ui-angular` como librería de componentes, preservando el comportamiento del componente existente y migrando el import del piloto.

Una búsqueda de solo lectura encontró 16 proyectos del workspace con `@bigso/ui-angular@1.0.1` en sus manifiestos y lockfiles. El patrón de API también aparece en código TypeScript y templates. Varias carpetas OrdAmy son variantes o copias, así que la cifra no equivale a 16 aplicaciones independientes en producción. `mi-bigso-frontend` es el piloto seleccionado.

La implementación existente incluye `BigsoProfileMenuComponent`, selector `bigso-profile-menu`, tipos, inputs y outputs. El componente emite intenciones; el host administra navegación y sesión. Los comportamientos documentados incluyen no cambiar el tenant de forma optimista, bloquear acciones mientras hay una operación pendiente y distinguir el logout de aplicación del logout global. Esta descripción registra el punto de partida, no obliga a conservar su API.

## Criterios de decisión

- Preservar el funcionamiento actual del componente de perfil.
- Migrar el import del piloto al nuevo nombre de paquete.
- La compatibilidad requerida para el piloto es de comportamiento observable; no se exige conservar la API, el selector ni los tipos actuales si el piloto puede migrarse correctamente.
- No interrumpir los demás consumidores conocidos de `@bigso/ui-angular@1.0.1`.
- Separar la decisión de compatibilidad funcional de la publicación y deprecación en npm.

## Opciones consideradas

### Conservar también el import antiguo en el paquete nuevo

Mantiene el path de paquete, pero no es posible renombrar un paquete publicado en npm en sitio y el usuario indicó que basta con preservar el comportamiento y migrar el import del piloto.

### Migrar el import del piloto y preservar el paquete anterior para sus demás consumidores

Cumple la dirección del usuario sin modificar a los consumidores que aún usan el paquete anterior. ADR-0004 acepta `@bigso/ui` para el consumo local del piloto; el registro y la publicación quedan sujetos a ADR-0016 y a autorización ejecutiva específica.

## Decisión

Preservar el comportamiento observable de `BigsoProfileMenuComponent` en la librería renombrada y migrar el import de `mi-bigso-frontend` cuando la nueva librería esté lista y su distribución haya sido aceptada. El import anterior no tiene que funcionar desde el paquete nuevo. Se permite ajustar la API, el selector y los tipos si la migración del piloto conserva el comportamiento requerido.

Mantener `@bigso/ui-angular@1.0.1` y los demás consumidores sin cambios durante esta transición. Este ADR no autoriza modificar, publicar, deprecar ni retirar paquetes en npm. La aceptación técnica comprobará los comportamientos observables acordados y que el piloto compile y funcione con el import nuevo. Cambios de API, selector y tipos son admisibles si se completa esa migración.

## Consecuencias

### Beneficios

- El piloto puede adoptar la nueva librería sin bloquear a otros consumidores actuales.
- Se protege el comportamiento funcional del componente existente.
- La migración queda separada de las acciones externas de publicación y deprecación.

### Costos y riesgos

- La funcionalidad puede preservarse aunque cambie el import del piloto; el código host requiere una migración coordinada.
- El paquete anterior seguirá existiendo mientras haya consumidores; no se define aquí su ciclo de vida posterior.
- La búsqueda encontró referencias en el workspace, pero no verificó qué proyectos están desplegados o activos en producción.

### Trabajo habilitado

- Diseñar y probar una ruta de migración local para el componente y el piloto, una vez que ADR-0004 determine nombre y distribución.
- Mantener intactos el paquete anterior y los demás consumidores durante la prueba.

## Revisar esta decisión cuando

- Aparezcan consumidores no inventariados con dependencias adicionales de la API actual.
- El piloto requiera cambiar el comportamiento observable del componente.
- El usuario decida migrar o deprecar otros consumidores.
