# Recorrido manual de VoiceOver — CRUD P0

Estado: **aprobado por Carlos para la revisión visual y VoiceOver del ejemplo principal**; detalle de pasos y entorno no informado. Este recorrido corresponde al ejemplo principal P0 del enlace 44524 (artefacto final tras la corrección de tabla y perfil); la implementación independiente del agente es distinta y sus resultados no se transfieren automáticamente. La automatización axe y las pruebas de teclado no sustituyen escuchar VoiceOver. Usa datos ficticios; el ejemplo guarda solo en memoria y «Restablecer demostración» recupera los 18 registros.

## Preparación

1. Abre [Clientes local](http://127.0.0.1:44524/?demo=clients). Si no responde, iniciar el servidor del ejemplo de desarrollo documentado en `apps/p0-demo/README.md` del candidato.
2. Activa VoiceOver con `Comando + F5` (en algunos teclados, `Fn + Comando + F5`). VO significa `Control + Opción` por defecto. Para abrir el rotor usa `VO + U`; flechas izquierda/derecha cambian categoría, arriba/abajo el elemento y Retorno selecciona. [Guía de Apple](https://support.apple.com/guide/voiceover/voiceover-rotor-mchlp2719/mac).
3. Registra fecha, versión de macOS, navegador/versión, tema y si utilizaste Quick Nav. Repite los pasos clave en claro y oscuro. No es necesario memorizar el texto exacto de VoiceOver: anota si comunica la información y permite actuar.

## Pasos y resultado esperado

| Paso | Acción | Resultado que debe escucharse o comprobarse |
|---|---|---|
| 1. Estructura | En el rotor, revisa encabezados y regiones. | Un encabezado principal «Clientes», navegación principal identificable y contenido principal. |
| 2. Filtros | Busca «cliente17@example.com» y activa Buscar. Cambia Estado a Inactivo y busca. | Etiquetas de búsqueda y estado; anuncio del número de resultados y filtros activos. Limpiar devuelve resultados y página inicial. |
| 3. Tabla | Navega por «Listado de clientes», sus encabezados, celdas y paginación. Activa ordenar por Nombre. | Se reconoce la tabla, nombre/correo/estado, dirección del orden y página actual; extremos deshabilitados se anuncian. |
| 4. Crear inválido | Activa Crear cliente y, sin escribir, Guardar cliente. | Se anuncia el diálogo y su propósito; el foco llega a Nombre. El diálogo permanece abierto, el primer campo inválido recibe foco y se anuncia cómo corregirlo. |
| 5. Crear y cancelar | Completa datos ficticios y cancela con Escape. Vuelve a abrir y crea un cliente válido. | Escape descarta el borrador y devuelve el foco; guardar anuncia «Cliente creado» y el cliente aparece en la tabla. |
| 6. Detalle y edición | Abre Acciones del cliente, elige Ver detalle, cierra con Escape. Abre Editar y guarda un cambio. | Menú y opciones identificables por teclado; diálogo nombrado, detalle legible, retorno de foco y confirmación de actualización. |
| 7. Eliminar | Elige Eliminar. Primero cancela; después vuelve a abrir y confirma. | Se anuncia la consecuencia y el nombre del cliente. Cancelar tiene foco inicial. Cancelar conserva la fila; confirmar anuncia eliminación y deja el foco en un lugar útil. |
| 8. Estados | Prueba búsqueda inexistente; luego «Mostrar carga», «Mostrar error» y Reintentar; finalmente «Mostrar colección vacía». | Sin resultados y colección vacía se distinguen con acciones claras. Carga se anuncia; error ofrece reintento y al recuperar el foco vuelve a la colección. |
| 9. Sidebar | En una ventana estrecha abre la navegación y pulsa Escape. En escritorio expande/contrae el grupo. | Se anuncia la navegación y su estado; Escape cierra el panel móvil y devuelve el foco al disparador. |

## Registro de resultado

Para cada paso anota **pasa / falla / no comprobado**, lo que escuchaste, acciones para reproducir, tema y tamaño de ventana. No marques aprobado un paso que no se haya escuchado. Si hay fallo, indica si impide comprender, navegar o completar la tarea. Comparte el registro para corregirlo y repetir únicamente los pasos afectados.

- Fecha / macOS / navegador:
- Tema claro / oscuro y tamaño de ventana:
- Resultado por paso 1–9:
- Fallos o anuncios confusos:

## Aprobación del 12 de diciembre de 2026

Carlos Montes respondió en esta conversación «Visual y VoiceOver aprobados» para el CRUD y la tabla del enlace `http://127.0.0.1:44524/?demo=clients`. Se registra su aceptación para esa revisión. No informó versión de macOS, navegador, resultados individuales de los nueve pasos ni hallazgos; por ello este registro no acredita esos detalles ni la implementación independiente del agente.
