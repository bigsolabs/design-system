# Verificación local del piloto

**Fecha:** 2026-12-06. **Alcance:** prueba de integración local, sin publicación ni cambio de autenticación en `mi-bigso-frontend`.

## Evidencia

- `npm run sync:baseline:check` y `npm run sync:baseline:check -- --source /Users/cmontes/BIGSO/brand` confirmaron que los diez archivos derivados coinciden con la fuente `brand`.
- `npm run tokens:check` confirmó que `dist/tokens.css` coincide con el generador y el contrato sincronizado.
- `npm run build` compiló `@bigso/ui@1.0.1`; `npm pack --pack-destination dist` generó `bigso-ui-1.0.1.tgz` localmente, sin publicar.
- `npm install --offline --no-audit --no-fund` actualizó el piloto para consumir ese tarball. La instalación avisó que el Node predeterminado (22.17.0) no cumple `>=22.22.3`; las verificaciones de Angular se ejecutaron con Node 22.22.3.
- `tsc --noEmit -p tsconfig.app.json` pasó en `mi-bigso-frontend`.
- El build de producción de una copia temporal del piloto pasó con Angular 22.3 y Node 22.22.3. La salida quedó en `/private/tmp/bigso-ds-pilot-production-check`.
- El preview se ejecutó en `127.0.0.1:4201` desde una copia temporal de `mi-bigso-frontend`, con `local-preview=1`, datos ficticios y el paquete local instalado. No se usó el proveedor de autenticación real.
- La interfaz se observó en claro y oscuro. En modo oscuro se abrió el menú compartido; Tab avanzó al selector de tenant y Escape cerró el menú devolviendo el foco al botón disparador.
- El sidebar propio y sus enlaces se observaron en la interfaz y el árbol de accesibilidad.

## Límites de esta verificación

- El modo oscuro del preview es una condición forzada de la copia temporal para inspeccionar los tokens y el componente compartido; no implica que `mi-bigso-frontend` deba ofrecerlo en producción (ADR-0013).
- La prueba no establece compatibilidad general con todo el rango de Angular declarado por la biblioteca; solo demuestra integración con el consumidor Angular 22.3 actual.
- Falta revisar el drawer del sidebar en viewport móvil: apertura, backdrop, límites de foco, cierre por navegación y restauración de foco. También falta revisar cambios de tenant y estados pendientes del menú en runtime.
- Los previews permanecen en las pestañas locales del navegador; la copia temporal no forma parte del repositorio.

## Resultado

La evidencia demuestra compilación, empaquetado local, consumo por el piloto y una interacción de teclado del menú compartido en ambos temas. No cierra las fases 3 ni 7; los recorridos móviles y otros estados siguen pendientes.
