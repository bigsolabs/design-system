# Guía de implementación y verificación CRUD P0

Usa las APIs reales del catálogo instalado. El ejemplo ejecutable del candidato `apps/p0-demo/src/clients.ts` muestra las firmas actuales; contrasta con las declaraciones del paquete antes de copiar un patrón. La aplicación controla datos y estados.

1. Crea un modelo con ID estable, nombre y correo válidos, estado y nota opcional. Filtra nombre/correo y estado sobre todos los datos, ordena y luego pagina. Reinicia página al filtrar y ajusta la última página al eliminar.
2. Conecta `BigsoFilterToolbarComponent` y `BigsoDataTableComponent` mediante sus inputs y eventos. Para carga/error/vacío/sin resultados utiliza sus inputs `state`, `emptyKind`, `emptyActionLabel`, y eventos `retry` y `emptyAction`. No inventes APIs de tabla.
3. Usa Reactive Forms con `HlmFieldImports`, `HlmInputImports`, `HlmTextareaImports` y `HlmNativeSelectImports` desde `@bigso/ui`. El selector de estado debe ser `<hlm-native-select>` con `<option hlmNativeSelectOption>` y FormControl, no un select visual local.
4. Enviar marca campos tocados. Si el formulario es inválido, enfoca el primero inválido y retorna sin guardar ni cerrar. Solo tras guardar correctamente cierra el diálogo. Cancelar/Escape descartan el borrador.
5. Para eliminar usa Dialog/AlertDialog con nombre, consecuencia específica, Cancelar enfocado inicialmente y retorno al disparador o foco seguro si se elimina. Eliminar ocurre solo tras confirmación explícita. El detalle es de solo lectura.
6. Verifica con pruebas de navegador: crear, detalle, editar y conservar ID, cancelar, error de validación sin cierre, eliminar/cancelar, filtros, orden, paginación y sus extremos, carga, error/reintento, vacío y cero resultados. Incluye teclado, foco y ambos temas. Un build no demuestra estos flujos.
7. Registra artefacto, versiones, modelo/configuración, comandos y resultados. No marques completado si falta un flujo, pruebas o un componente se implementa localmente contra el contrato del piloto.
