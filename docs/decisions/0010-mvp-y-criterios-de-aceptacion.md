# ADR-0010: MVP y criterios de aceptación

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0002, ADR-0003, ADR-0004, ADR-0007, ADR-0008, ADR-0009, ADR-0013

## Contexto

El piloto es `mi-bigso-frontend`. ADR-0008 establece que se conserva el comportamiento observable del menú de perfil y se migra el import del piloto; no obliga a mantener su API, selector o tipos actuales. ADR-0004 resuelve el consumo local de prueba bajo el nombre candidato `@bigso/ui`; su publicación permanece fuera del MVP.

## Decisión

El MVP validará el recorrido desde la fuente normativa hasta una aplicación Angular: generación inicial de tokens y temas; integración con Angular/Spartan necesaria para el piloto; documentación de uso y ownership; y adopción del menú de perfil en `mi-bigso-frontend` mediante el import nuevo. También demostrará al menos un componente propio del producto que use los fundamentos acordados sin depender de una publicación de Bigso UI. El comportamiento observable del menú se preservará. No se migrarán otros consumidores en este incremento.

El componente propio elegido para la prueba es el **sidebar de navegación del portal** de `mi-bigso-frontend`. Se mantendrá como componente propiedad del producto, separado del paquete compartido, y usará los fundamentos acordados. El MVP es el primer incremento verificable del catálogo objetivo; no limita el alcance final del repositorio.

El usuario aceptó el MVP y eligió el sidebar el 2026-12-06.

### Addendum: excepción posterior del piloto

ADR-0020, aceptado el 2026-12-06, modifica parcialmente el criterio del sidebar propio para `mi-bigso-frontend`: el sidebar y el encabezado se trasladan a `@bigso/ui` como componentes **Piloto**. El objetivo del MVP de demostrar la composición del producto con fundamentos compartidos se conserva; páginas, rutas, permisos, datos y composición de pantallas siguen perteneciendo al piloto. La opción general de componentes propios continúa vigente para los demás productos.

## Criterios de aceptación

- Los tokens y temas generados corresponden al contrato normativo de `brand`; los tokens y componentes de `@bigso/ui` funcionan en claro y oscuro (ADR-0013). No se exige que el piloto ni otro producto implemente selector, persistencia o adopción global de dark mode.
- La integración permite que el piloto use componentes compartidos y mantenga componentes propios según las reglas de ownership.
- Criterio original, modificado para el piloto por ADR-0020: el sidebar de navegación usa los fundamentos acordados. En `mi-bigso-frontend` se consume desde `@bigso/ui`; en otros productos puede permanecer propio.
- El menú de perfil conserva su comportamiento observable requerido en el piloto, incluidos los flujos de tenant pendiente y alcance de logout.
- El import de `mi-bigso-frontend` apunta a la nueva biblioteca. Los demás consumidores permanecen sin cambios en este incremento.
- Se documentan instalación/uso, ownership y límites conocidos del piloto.
- No se publica, depreca ni retira ningún paquete sin la decisión y autorización ejecutiva correspondientes.

## Decisiones ejecutivas pendientes

ADR-0004 resuelve la identidad para la prueba local: `@bigso/ui` como nombre candidato y consumo desde un tarball local. `npm view @bigso/ui name version --json` devolvió `E404 Not Found` en el registro público el 2026-12-06; esto no reserva el nombre. Publicación y deprecación requieren autorización ejecutiva específica.
