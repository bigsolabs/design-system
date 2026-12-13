# Prueba independiente de agente P0

Dos intentos ejecutados en `/private/tmp/bigso-prueba-agente`, con consumidor limpio y tarballs locales. Se proporcionaron la skill `skills/bigso-ui/SKILL.md` y el catálogo generado. Modelo heredado de la sesión, identificador exacto no acreditado. El agente construyó el ejemplo sin copiar el ejemplo previo.

El primer intento compiló, pero omitió detalle, eliminación, correo/estado y estados funcionales. El segundo compiló sin errores de imports y agregó detalle, eliminación, correo y estado. Sigue sin cumplir el gate: faltan carga/error/vacío y pruebas funcionales/accesibilidad; la validación cierra el diálogo al fallar, usa select HTML local fuera de la receta de UI y no acredita confirmación destructiva ni foco seguro. No se midieron sistemáticamente duplicaciones ni hardcodes. Se agotó el límite de dos intentos. No se afirma éxito.

[Fuente intento 1](prueba-agente-p0/intento1.ts) · [build 1](prueba-agente-p0/intento1-build.log) · [fuente intento 2](prueba-agente-p0/intento2.ts) · [build 2](prueba-agente-p0/intento2-build.log).

Antes de un nuevo ensayo autorizado debe fortalecerse la documentación para proporcionar un recorrido completo de Forms, estado y confirmación, y definir un mecanismo reproducible de evaluación con trazabilidad de modelo y configuración. El ensayo actual no acredita el objetivo.

## Correcciones posteriores

La skill incorpora `skills/bigso-ui/referencia-crud.md` con los patrones concretos que faltaron en los dos intentos: validación sin cierre, selección nativa mediante la receta pública, estados y reintento, confirmación segura, paginación controlada y pruebas de comportamiento. Se comprobó frontmatter y enlace. El validador oficial no ejecutó porque el Python disponible no incluye PyYAML. Estas correcciones no convierten el ensayo anterior en aprobado ni autorizan un tercer intento dentro del límite existente.
