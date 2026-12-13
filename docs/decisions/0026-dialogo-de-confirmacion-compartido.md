# ADR-0026: Diálogo compartido para confirmar acciones

- **Estado:** Aceptado el 2026-12-09
- **Fecha:** 2026-12-09
- **Responsable:** Carlos Montes
- **Decisor:** usuario
- **Relacionados:** ADR-0002, ADR-0003, ADR-0004, ADR-0010, ADR-0013, ADR-0017, ADR-0020

## Contexto

ADR-0020 establece que los componentes visuales interactivos del piloto `mi-bigso-frontend` deben provenir de `@bigso/ui`. La auditoría del piloto encontró dos usos de `window.confirm()` en `iam-pages.component.ts`: retirar un miembro de una organización y eliminar un rol. Aunque la lógica de la operación pertenece al producto, la confirmación es una interacción visual del navegador y no un componente controlable, tematizable ni verificable desde Bigso UI. El usuario confirmó que esta brecha está dentro del alcance de ADR-0020 y pidió definir un diálogo compartido.

El diálogo debe comunicar intención y resultado de confirmación/cancelación. El producto conserva permisos, llamadas al servicio, manejo de errores y ejecución de la operación; el diálogo no recibe ni ejecuta acciones de negocio.

La guía base de Bigso Design System incluye `role="dialog"` y `aria-modal="true"` para modales. Esta decisión específica el uso de `<dialog>.showModal()`, cuya semántica nativa ya expone el diálogo y su modalidad; no se duplicarán esos atributos en ese elemento nativo. La regla general de la guía se mantiene para implementaciones personalizadas que no usen `<dialog>` modalmente.

## Criterios de decisión

- Cumplir ADR-0020 para toda interfaz visual del piloto.
- Mantener accesibilidad nativa, teclado y gestión de foco del navegador.
- Permitir temas claro y oscuro mediante tokens canónicos, sin colores locales.
- Representar claramente acciones destructivas y hacer segura la acción inicial.
- Mantener una API presentacional, pequeña y reutilizable desde Angular.
- Reemplazar ambos flujos actuales preservando sus mensajes, etiquetas y comportamiento funcional.

## Opciones consideradas

### Opción A: diálogo compartido basado en `<dialog>` nativo

Usar `HTMLDialogElement.showModal()` dentro de un componente Angular de `@bigso/ui`. El navegador aporta semántica modal, fondo inerte, contención y retorno del foco, y cierre con Escape. La acción segura Cancelar recibe el foco inicial; confirmar es explícita y no se activa por defecto. Estilos, estados y controles internos provienen de tokens y componentes Bigso.

Beneficios: reduce lógica manual de accesibilidad y satisface el límite del piloto. Costos: requiere pruebas del comportamiento nativo en navegadores objetivo y una API de Angular cuidadosamente sincronizada con abrir/cerrar.

### Opción B: construir una ventana modal personalizada sobre elementos genéricos

Implementar roles, foco, teclado, fondo inerte y cierre manualmente.

Beneficios: control completo del marcado y comportamiento. Costos: más código propio, mayor riesgo de errores de accesibilidad y duplicación de capacidades disponibles en `<dialog>`.

### Opción C: conservar `window.confirm()` como excepción

Mantener la confirmación nativa y aceptar que el navegador controle presentación y tema.

Beneficios: implementación mínima. Costos: contradice el límite confirmado por el usuario, no permite coherencia visual y no ofrece API compartida verificable.

## Decisión

Se adopta la **opción A**: un componente Angular de confirmación en `@bigso/ui`, basado en `<dialog>` y abierto modalmente mediante `showModal()`.

API: `open`, `dialogId`, `title`, `message`, `confirmLabel`, `cancelLabel` y `tone` (`default` o `destructive`); eventos `openChange`, `confirmed` y `cancelled`. `dialogId` es requerido y único en el documento para enlazar el nombre y la descripción accesibles. El componente no ejecuta callbacks ni cierra por una promesa de negocio. La integración del producto cierra el diálogo y realiza la operación al recibir `confirmed`; ante Escape/cancelación, cierra sin ejecutar la acción. Los textos de ambos usos permanecen definidos por el consumidor.

El botón Cancelar tendrá el foco inicial. Escape cancela usando el evento nativo; no se añadirá un focus trap, `role="dialog"`, `aria-modal` ni manejo manual duplicado. El diálogo no se cerrará por clic en el backdrop. La variante destructiva comunicará el riesgo con texto y estilos semánticos; color no será el único indicador.

**Decisión ejecutiva:** Carlos Montes aprobó esta propuesta el 2026-12-09. Queda habilitada la implementación, sustitución de los dos `window.confirm()` del piloto y pruebas de componente/consumidor. La aprobación no autoriza publicar el paquete.

## Consecuencias

### Beneficios

- Los dos flujos IAM cumplirán el límite visual de ADR-0020.
- Tema, contraste, dimensiones táctiles y estilos serán verificables desde `@bigso/ui`.
- El producto conservará el control sobre permisos y operaciones.
- El patrón podrá reutilizarse en otros productos cuando corresponda.

### Costos y riesgos

- Se añade una API pública de componente y mantenimiento a la biblioteca.
- Deben verificarse foco inicial y retorno, cancelación con Escape, cierre explícito, lector de pantalla, ambos temas y viewport estrecho.
- El cierre asíncrono de la acción debe permanecer bajo control del host para evitar cierres prematuros o ejecuciones dobles.

### Trabajo habilitado tras aceptar

- Implementar y documentar el componente compartido y sus estados.
- Añadir cobertura de teclado, accesibilidad, temas y acciones destructivas.
- Migrar las confirmaciones de retirar miembro y eliminar rol en el piloto sin alterar sus llamadas ni reglas de negocio.
- Registrar el componente en el catálogo y actualizar la evidencia de fase 7.

## Revisar esta decisión cuando

- La matriz de navegadores del piloto muestre diferencias que comprometan la interacción nativa.
- Se requiera un flujo de confirmación con contenido complejo o estado asíncrono que no quepa en esta API.
- Una futura API nativa equivalente ofrezca una alternativa más accesible y compatible.
