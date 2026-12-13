# ADR-0027: Bloques, layouts y plantillas distribuibles

- **Estado:** Aceptado
- **Fecha:** 2026-12-10
- **Decisor:** Carlos Montes
- **Relacionados:** ADR-0002, ADR-0004, ADR-0020; [objetivo propuesto](../propuestas/objetivo-bigso-spartan-tailadmin.md)

## Contexto

Los productos necesitan tanto controles reutilizables como una estructura administrativa lista para adaptar. El usuario confirmó que la biblioteca transversal se mantiene y pidió incluir bloques grandes y una plantilla completa en el objetivo, con un único cierre. Spartan ofrece bloques y layouts que sirven como punto de partida.

## Decisión

`@bigso/ui` puede distribuir componentes compuestos, bloques y layouts transversales, incluidos layouts administrativos. El producto aporta navegación, contenido, datos, permisos y servicios mediante puntos de composición documentados. Se mantiene la propiedad híbrida del ADR-0002 y la excepción del piloto del ADR-0020.

El objetivo incluye además una plantilla administrativa distribuible como código de partida adaptable, basada en `@bigso/ui`, con dashboard, listado, formulario, navegación y datos de ejemplo. El producto que la adopta mantiene su copia; las piezas consumidas desde la biblioteca siguen su ciclo de versiones. El mecanismo concreto de entrega se decidirá técnicamente y documentará con una prueba de consumidor, sin exigir una CLI ni publicar paquetes ahora.

El objetivo tendrá una entrega y cierre únicos. La organización interna del trabajo no implica entregas finales parciales.

### Mecanismo de entrega comprobado

La plantilla vive como proyecto Angular independiente en `mi-bigso-frontend/templates/admin`. Puede copiarse desde esa carpeta o extraerse del archivo de fuentes generado con `npm pack --ignore-scripts`. El producto instala los tarballs locales de UI y tokens, conserva su nuevo lockfile y personaliza identidad, rutas y datos en los archivos de la copia. La aplicación del piloto mantiene sus servicios y guards. [Verificación en un consumidor independiente](../verificaciones/plantilla-admin-independiente.md).

## Consecuencias

- La biblioteca debe documentar contratos, accesibilidad, temas, dependencias y compatibilidad de bloques y layouts, además de componentes individuales.
- La plantilla debe documentar procedencia, instalación, personalización y actualización, distinguiendo código propio de dependencias compartidas.
- El catálogo de referencia y el piloto demuestran el consumo; la lógica y los datos específicos permanecen en los productos.
- Este ADR acepta el modelo de distribución, no autoriza publicación, deprecación ni migración de otros productos.
