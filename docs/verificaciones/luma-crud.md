# CRUD de clientes y accesibilidad automatizada

Candidato aislado del 2026-12-11, zona de Bogotá. La biblioteca y el piloto reales no recibieron cambios. La aplicación de ejemplo está en `biblioteca/apps/p0-demo` dentro del [archivo de fuentes](luma-crud/candidato-y-demo.tar.gz). Usa Angular CLI 22.3 y consume tarballs por API pública.

El CRUD contiene 18 clientes y páginas de cinco filas. Implementa búsqueda y filtro sobre el conjunto completo, orden, creación, detalle, edición con ID estable, eliminación confirmada, cancelación sin cambios, ajuste de página tras borrar, carga, error con reintento, vacío y cero resultados. Los datos son locales. Las acciones de negocio permanecen en la aplicación. Incluye cambio manual de tema y conservación de preferencia local.

Pasaron ocho recorridos Chromium en 375/768/1024/1440 × 1000 claro/oscuro. Cubren validación, teclado, foco modal y retorno, Cancelar como foco inicial destructivo, borrado de última página, contenido textual escapado, enlaces y navegación responsive. Pasaron 43 pruebas unitarias y build de producción de biblioteca y ejemplo. [Prueba](luma-crud/crud.spec.cjs) · [Resultados](luma-crud/crud-resultados.json) · [Unitarias](luma-crud/tests-crud-a11y-final.log) · [Build ejemplo](luma-crud/demo-build.log).

Axe-core 4.14.1 ejecutó 32 barridos WCAG 2.1 A/AA en lista, formulario inválido, detalle, confirmación, sin resultados, carga, error y vacío, en 375/1440 y ambos temas. Resultado final sin violaciones críticas o serias detectadas. Se corrigieron el hover primario con el token `brand-hover`, el nombre visible/accesible del perfil y el target de cierre de diálogo de 44 px. Se conservan resultados iniciales y finales. [Inicial](luma-crud/a11y-antes.json) · [Final](luma-crud/a11y-resultados.json) · [Prueba](luma-crud/a11y.spec.cjs). La automatización no sustituye la revisión manual con lector de pantalla ni la revisión humana final.

El tarball completo tiene SRI `sha512-35nvxU1ZLyRakilBqOH8D7oyoZmpjoAsWbNewKa6DUYfvfoSW6A7uul5JCV/HV4lRVTxYFMJvrbj82mMdWfa/Q==`. [Manifiesto de hashes](luma-crud/manifest.json) · [Móvil oscuro](luma-crud/crud-final-375-dark.png) · [Escritorio claro](luma-crud/crud-final-1440-light.png).

El candidato sigue sin integrarse al checkout central. El catálogo generado, skill, prueba de agente, documentación completa y gates de revisión manual y aceptación ejecutiva siguen pendientes. No se declara terminado el P0 ni se publica ningún paquete.
