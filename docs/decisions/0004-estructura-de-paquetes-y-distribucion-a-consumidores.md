# ADR-0004: Estructura de paquetes y distribución a productos consumidores

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0002, ADR-0003, ADR-0008, ADR-0009, ADR-0011

## Contexto

La propuesta plantea distribuir componentes Angular, mientras que el flujo habitual de Spartan copia el código Helm al producto y agrega Brain como dependencia npm. Un paquete Angular central puede reducir divergencias, pero debe demostrar que Tailwind incorpora sus estilos y que funcionan las dependencias peer, los temas y las exportaciones del paquete en una aplicación independiente. Un registro de recetas de código fuente puede reducir esperas, pero deja el mantenimiento local y requiere procedencia y política de actualización.

Ya hay una experiencia de distribución central: `mi-bigso-frontend` instala `@bigso/ui-angular` v1.0.1 desde npmjs. El paquete exporta un menú de perfil, no un catálogo de fundamentos; sus estilos no consumen el contrato. El manifiesto apunta a publicación pública. En el inventario inicial del 2026-12-06, la configuración de desarrollo/build del paquete usaba Angular 18.2 aunque declaraba peers `>=18 <23`; la compatibilidad efectiva con el piloto no se había probado en ese corte. El consumidor usa Angular 22.3 y no declara Tailwind. Esta evidencia demuestra distribución de un componente, no integración con Spartan/Tailwind ni que el paquete sea la base adecuada para el sistema completo.

El usuario propone evolucionar `@bigso/ui-angular` a la librería de componentes con otro nombre y conservar el funcionamiento del componente existente. Según la [documentación oficial de npm sobre nombres de paquetes](https://docs.npmjs.com/unpublishing-packages-from-the-registry/), cambiar el nombre requiere volver a publicar bajo otro nombre; cuando hay consumidores, npm recomienda deprecar el paquete anterior en vez de retirarlo. El piloto es un consumidor conocido. La publicación y la deprecación son acciones externas y requieren autorización ejecutiva específica.

## Criterios de decisión

- Permitir que los productos avancen sin crear una dependencia innecesaria de releases centrales.
- Mantener actualizaciones compartidas y compatibilidad fiables para componentes estables.
- Asegurar la detección de clases Tailwind y la inclusión de estilos en aplicaciones consumidoras.
- Declarar las dependencias peer de Angular y Spartan sin duplicar el runtime de Angular.
- No elegir Nx ni un registro hasta demostrar que resuelven una necesidad concreta.

## Opciones consideradas

### `@bigso/ui` como nombre candidato

Coincide con el nombre propuesto para la librería y con la nomenclatura de paquetes de Bigso. El perfil público revisado lista `@bigso/ui-angular`. El 2026-12-06, `npm view @bigso/ui name --json` devolvió `E404` desde el registro público: no hay metadatos de un paquete público con ese nombre en esa fecha. Esto no reserva el nombre; debe verificarse otra vez antes de publicar.

### Publicar la librería con un nombre nuevo y migrar solo el piloto

La librería nueva evolucionaría desde el paquete existente. `mi-bigso-frontend` migraría su import; los demás consumidores conocidos permanecen sin cambios en `@bigso/ui-angular@1.0.1`. ADR-0008 confirma que no se requiere conservar el import anterior en la librería nueva. La publicación del nuevo paquete y cualquier deprecación requieren autorización ejecutiva.

### Mantener `@bigso/ui-angular` como nombre y ampliar el paquete

Evita el cambio de nombre técnico, pero no cumple la dirección del usuario de convertirlo en una librería con nombre nuevo.

### Registro de código fuente o recetas copiables

El consumidor copia los componentes elegidos. Permite personalizarlos localmente, pero mantiene la obligación de rastrear y actualizar su procedencia.

### Paquete central y recetas locales opcionales

Podría alinearse con el ADR-0002, pero amplía las herramientas y el gobierno; no se debe asumir antes de la prueba técnica.

## Decisión

Evolucionar el código fuente de `@bigso/ui-angular` como la biblioteca Angular de componentes compartidos bajo el nombre candidato `@bigso/ui`. Bigso UI contendrá componentes reutilizables; los componentes específicos o exploratorios permanecen en cada producto y no requieren un release central (ADR-0002). `mi-bigso-frontend` probará un build local de la biblioteca y migrará el import del menú conforme a ADR-0008. El usuario aprobó esta propuesta el 2026-12-06. El paquete publicado `@bigso/ui-angular@1.0.1` y los demás consumidores quedan intactos.

El MVP no incluirá un CLI ni un catálogo separado de recetas copiables. Los productos pueden crear sus componentes propios directamente; si se necesita copiar/adaptar una fuente disponible, queda bajo ownership local según `docs/component-ownership.md`. La evaluación posterior al piloto confirmó que el sidebar se pudo implementar y mantener en el producto sin CLI ni receta central; no hay evidencia actual que justifique añadir ese canal. Se reconsiderará si otro producto solicita copiar una fuente compartida o si la adopción revela una espera que el paquete no resuelva.

No publicar ni deprecar paquetes durante la prueba. `@bigso/ui` no estaba publicado en npm en la consulta inicial del 2026-12-06; esa consulta no reservó el nombre. Antes de publicar se verificará de nuevo y se solicitará autorización ejecutiva específica para registro, publicación o deprecación.

### Evidencia requerida para la prueba técnica

- Construir la librería sin publicar y consumirla localmente en `mi-bigso-frontend` con Angular 22.3. El paquete actual desarrolla y compila con Angular 18.2 y declara peers hasta Angular 22; esa compatibilidad declarada no demuestra que el artefacto funcione con el piloto.
- Verificar la integración de estilos en Tailwind CSS v4, requerido por Spartan, dado que el piloto actualmente no declara Tailwind.
- Confirmar que los temas y estilos del componente consumen los tokens derivados de `brand`, sin valores corporativos duplicados.
- Migrar el import del menú en un cambio local del piloto y comprobar los comportamientos observables acordados en ADR-0008.
- Registrar pasos, dependencias y cualquier bloqueo de releases; dejar intacto el paquete publicado `@bigso/ui-angular@1.0.1`.

### Evidencia de la prueba local — 2026-12-06

Se ejecutó una prueba aislada en copias temporales de la biblioteca y de `mi-bigso-frontend`; los repositorios originales no se modificaron. Se renombró el paquete de prueba a `@bigso/ui`, se generó el tarball local y se instaló en la copia del piloto. La migración del único import de TypeScript a `@bigso/ui` pasó `typecheck` y el build de producción de Angular 22.3. También pasaron las cuatro pruebas existentes de la biblioteca y las seis pruebas del piloto.

**Registro histórico del 2026-12-06:** el origen `@bigso/ui-angular` se probó bajo el nombre local `@bigso/ui@1.0.1`; se generó un tarball sin publicarlo. `mi-bigso-frontend` migró entonces el import del menú de perfil, agregó Tailwind CSS v4 y Spartan, y conservó el sidebar en el producto. El CSS global usaba alias derivados del contrato y la salida de producción contenía las utilidades `bg-sidebar`, `text-sidebar-foreground` y targets de 44×44 px. El estado actual del paquete y del sidebar se registra en ADR-0020 y en la evidencia local; el token CSS conserva `.light`, `.dark` y la preferencia del sistema.

**Estado posterior:** el detalle anterior describe el corte inicial. ADR-0020 y la evidencia del 2026-12-07 registran que el sidebar y el encabezado también se consumen desde `@bigso/ui`; las páginas y la composición permanecen en el piloto.


En la verificación posterior, `@bigso/ui@1.0.1` se reconstruyó y consumió desde un tarball local. Se corrigieron aliases de radio autorreferenciales en el adaptador Spartan del piloto, el sidebar marca el enlace activo con `aria-current="page"` y `@for` usa una clave única. En el drawer móvil, el foco inicial se mueve al primer enlace cuando termina la transición de apertura; Tab y Shift+Tab permanecen dentro, Escape devuelve el foco al botón disparador y navegar a `Mi cuenta` cierra el drawer. El preview con datos ficticios también observó el cambio de tenant y los estados/alcances de logout mediante respuestas demoradas simuladas únicamente en el clon. El build de producción del piloto pasó con Node 22.22.3 y Angular 22.3. **En el estado del roadmap fechado el 2026-12-06, esta evidencia se registró como cierre de fases 3 y 7 para la prueba local; la reauditoría del 2026-12-07 reabrió la fase 7 por las brechas de tokens y calidad de componentes descritas en la hoja de ruta actual.** No verifica API/SSO reales ni publica/depreca paquetes. Detalles en [`docs/verificaciones/piloto-local.md`](../verificaciones/piloto-local.md).

La consulta autorizada `npm view @bigso/ui name version --json` devolvió `E404 Not Found` en el registro público el 2026-12-06. El nombre no aparece publicado en ese registro al momento de la consulta; no quedó reservado y la verificación debe repetirse antes de publicar.

## Consecuencias

- No publicar paquetes ni declarar compatibilidad hasta que la prueba técnica tenga éxito.
- Nx, pnpm workspaces, Storybook y un registro privado siguen siendo opciones abiertas.
- Una prueba exitosa habilitará un paquete piloto aprobado por ADR; no compromete a distribuir centralmente todos los componentes.
- La integración local acredita empaquetado, Tailwind/Spartan, tokens/temas, ownership separado, compilación y los recorridos de menú compartido aceptados. La fase 3 está cerrada; la fase 7 se cerró en el corte inicial y permanece abierta en el estado actual hasta resolver ADR-0021 y verificar el sidebar sin overrides de producto. El backend/SSO real y otros consumidores no se verificaron. Reconstruir el tarball local sigue siendo requisito para consumir cambios; esto no habilita publicar ni deprecar.

## Revisar esta decisión cuando

- La primera integración revele problemas de estilos, versiones, latencia de releases o propiedad local que la prueba no haya previsto.
