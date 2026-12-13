# ADR-0020: Componentes de interfaz del piloto desde Bigso UI

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable:** Carlos Montes (provisional, según ADR-0015)
- **Decisor:** usuario
- **Relacionados:** ADR-0002, ADR-0007, ADR-0008, ADR-0010, ADR-0017, ADR-0019

## Contexto

El usuario indicó que `mi-bigso-frontend` debe adoptar componentes desde `/ui`; el producto conserva la composición visual de sus páginas y las responsabilidades propias de la aplicación. El piloto ya tiene un sidebar y un encabezado responsive locales. Mantenerlos como componentes de interfaz locales contradice el objetivo específico del piloto, aunque ADR-0002 permite normalmente componentes propios.

## Decisión

### Aclaración y ampliación aceptada el 2026-12-07

En `mi-bigso-frontend`, todo **componente visual de interfaz** debe consumirse desde `@bigso/ui`. Esto incluye controles (botones, campos, selección), navegación, menús, tarjetas, estados, tablas/listas con presentación propia y patrones visuales reutilizables, sean compartidos o estén aún en estado **Piloto**. No se implementan versiones locales ni se copia código de esos componentes al piloto. Si falta una pieza necesaria, se incorpora y verifica en `@bigso/ui` antes de usarla.

El piloto sí mantiene páginas y componentes de **composición de producto**: resuelven rutas y casos de uso, obtienen datos, aplican permisos y ensamblan componentes de `@bigso/ui` con contenido propio. Pueden usar HTML semántico para estructura y contenido editorial, pero no crear controles o patrones visuales interactivos locales ni estilos que repliquen variantes de Bigso UI. La composición puede agrupar varios componentes y definir su orden, jerarquía, distribución y responsive a nivel de pantalla.

La regla no obliga a convertir cada nodo HTML ni cada recurso de marca en un componente de biblioteca. Se consideran contenido/composición del piloto las ilustraciones editoriales estáticas, maquetas que explican el producto sin ser controles reales, logotipos, motivos decorativos y la estructura visual única de la landing, siempre que no escondan controles interactivos ni reimplementen patrones de `@bigso/ui`. Cuando una pieza tenga comportamiento de interfaz, presente datos reales como un patrón reutilizable o aparezca como control/superficie del producto, debe venir de `@bigso/ui`. Por ejemplo, las tarjetas reales de producto usan `BigsoCard` y `BigsoBadge`; la ilustración de ecosistema y sus nodos decorativos se mantienen como composición editorial.

La regla es específica del piloto y más estricta que el modelo híbrido general de ADR-0002, que sigue permitiendo componentes propios en otros productos. La revisión estática del 2026-12-07 encontró dos botones destructivos nativos en IAM y enlaces nativos en varias páginas. El 2026-12-07 se migraron todos los enlaces observados a `BigsoLinkComponent`; la verificación estática posterior no encontró `<a>` nativos en `src/app`. La migración de los dos botones depende de ADR-0022 y la adopción sigue parcial hasta resolver ese gate y completar la revisión visual y accesible por componente.

Los componentes reutilizables de `@bigso/ui` son presentacionales: reciben datos/configuración por entradas y comunican intenciones por eventos. No resuelven permisos, cargan datos del producto ni definen rutas. El host entrega el destino; un componente de enlace puede delegar su navegación interna en Angular Router. Las primitivas externas (por ejemplo, Spartan) se encapsulan detrás de componentes de `@bigso/ui` cuando sean parte de la interfaz adoptada por el piloto.

El sidebar del portal y el encabezado del sitio se incorporan al catálogo de `@bigso/ui` como **Piloto**. No se consideran promovidos a **Compartido** hasta cumplir los criterios de ADR-0017 y contar con evidencia de reutilización en más de un producto. Esta excepción es específica de `mi-bigso-frontend`; no elimina la opción de componentes propios en otros productos prevista por ADR-0002.

Todo componente incorporado debe cumplir contrato de API, accesibilidad, teclado, objetivos táctiles, movimiento reducido, tokens y soporte explícito de temas claro/oscuro aplicable a la propia pieza. El producto no queda obligado a ofrecer modo oscuro integral.

### Lectura operativa confirmada el 2026-12-07

La regla no prohíbe que el piloto tenga componentes Angular de página. Estos pertenecen al producto cuando su responsabilidad es resolver una ruta/caso de uso, gestionar estado y datos, y ensamblar componentes de `@bigso/ui`. La composición de pantalla puede ordenar, agrupar y distribuir componentes, definir su jerarquía responsive, y aportar texto, imágenes y otros contenidos propios.

El límite se determina por responsabilidad, no por la etiqueta HTML: un botón, enlace de navegación, campo, selector, casilla, menú, aviso, estado, tarjeta/panel o patrón interactivo con presentación propia debe ser de `@bigso/ui`. No se crea en el piloto una clase Angular, directiva o bloque HTML/CSS para duplicar una pieza visual de la biblioteca. Si falta la pieza, primero se implementa en `@bigso/ui`, se documenta en el catálogo y se verifica con sus contratos antes de adoptarla.

Se permite HTML semántico que estructura o expresa contenido de página (`main`, `section`, encabezados, párrafos, listas, tablas de contenido y elementos decorativos), junto con CSS de composición para grillas, columnas y espaciado de la página. Ese CSS no puede redefinir estados/variantes de controles ni crear una superficie reutilizable que suplante un componente de `@bigso/ui`. La decoración editorial única de una composición puede quedarse en el producto mientras no opere como control, navegación o patrón reusable.

La auditoría estática del 2026-12-07 encontró enlaces nativos en landing, autenticación y documentación del sistema; dos acciones destructivas nativas en IAM; y un patrón nativo de disclosure en la documentación. Después se migraron todos los enlaces observados a `BigsoLinkComponent`, preservando destinos y contenido. La navegación al fragmento `#tokens` se verificó en navegador después de habilitar `anchorScrolling` en el router del piloto. El disclosure se migró a `BigsoDisclosureComponent`, conservando `<details>/<summary>`, y se verificó el build y su uso por teclado en tema oscuro. Solo quedan los dos botones destructivos sujetos a ADR-0022 y la verificación integral de accesibilidad/estilos. Esta auditoría estática no equivale a esa verificación integral.

### Reconfirmación ejecutiva del límite — 2026-12-07

El usuario confirma que `mi-bigso-frontend` debe usar componentes de `@bigso/ui` para toda pieza que sea componente visual de interfaz, y que la aplicación conserva la composición visual de sus páginas. Los dos botones destructivos locales detectados son una brecha temporal pendiente de ADR-0022; no constituyen una excepción aprobada ni satisfacen el objetivo de adopción. Las páginas y componentes Angular del piloto siguen permitidos cuando resuelven rutas/casos de uso, datos, permisos, estado y composición, sin recrear controles o superficies de la biblioteca.

La adopción solo se considera completa cuando no queden controles ni patrones visuales de interfaz implementados localmente y cada pieza consumida desde `@bigso/ui` haya pasado su contrato aplicable: API y estados, accesibilidad y teclado, contraste/temas claro y oscuro, tokens, movimiento reducido, área táctil y comportamiento responsive. La evidencia de build o de adopción estática por sí sola no certifica esos criterios. ADR-0021, ADR-0022 y ADR-0023 siguen siendo decisiones pendientes; sus cambios dependientes no se presumen aprobados por esta reafirmación del límite.

El usuario reafirma el 2026-12-07 que `mi-bigso-frontend` debe contener solo componentes visuales provenientes de `/ui`; el producto organiza sus composiciones visuales y mantiene la lógica de aplicación. “Composición” comprende jerarquía, orden, distribución y estructura semántica de página con texto, contenido e ilustraciones propios; no habilita controles, superficies o patrones de interfaz locales. Si hace falta una pieza de interfaz, se amplía `/ui` y se verifica allí antes de adoptarla. Esta precisión confirma ADR-0020 y no cambia la regla general de ADR-0002 para otros productos.

### Aclaración tras auditoría independiente — 2026-12-07

La regla cubre también las superficies que agrupan contenido del producto con una acción real, aunque aparezcan una sola vez. La composición del piloto puede decidir su posición, orden, ancho y relación responsive, pero la superficie/patrón de CTA debe componerse con `@bigso/ui`. En particular, `.final-cta-card` de la landing aún define en `mi-bigso-frontend` un panel de marca con gradiente, radio y contenido accionable; es una brecha del ADR-0020 pendiente de extracción. El logo y los motivos geométricos decorativos de esa CTA pueden seguir como contenido editorial del piloto. La nueva superficie necesita el contrato de tokens de ADR-0023 antes de implementarse.

## Consecuencias

- El piloto depende de la distribución local de `@bigso/ui` para adoptar nuevas piezas; los componentes existentes se migran en el mismo ciclo local, sin publicación.
- La composición y lógica de cada pantalla siguen evolucionando en el piloto.
- Las nuevas necesidades visuales del piloto se implementan primero en `@bigso/ui`; esto amplía el catálogo, el trabajo de accesibilidad y la superficie de compatibilidad. El catálogo de componentes y la evidencia de adopción deben reflejar cada alta.
- La migración pendiente de controles/patrones existentes se hará por grupos funcionales y preservará el comportamiento de producto; hasta terminarla, el piloto no cumple aún el límite completo de este ADR.
- El paquete adquiere nuevos contratos de componente y su mantenimiento provisional corresponde a Carlos Montes.
- La incorporación requiere documentación, ejemplos y verificación visual, funcional y accesible antes de dar cada componente por adoptado.
- La auditoría posterior identificó la superficie accionable `final-cta-card` de la landing como una pieza visual local pendiente de migración; ADR-0023 debe definir antes su contrato de tokens.

## Revisar esta decisión cuando

- El costo de mantener un componente en `@bigso/ui` bloquee de forma demostrable al piloto.
- La evidencia de uso en otros productos permita promover un componente de **Piloto** a **Compartido** conforme a ADR-0017.
- Una nueva evidencia ejecutiva cambie el límite entre componentes visuales de biblioteca y composición propia del piloto.


## Actualización posterior — ADR-0021–0025

El 2026-12-09 se aceptaron ADR-0021 a ADR-0025 y se implementaron en el piloto: la superficie del sidebar ya usa tokens del sistema sin override cromático local; Retirar y Eliminar usan la variante destructiva de BigsoButton; la landing consume BigsoMarketingCtaSurfaceComponent y conserva su contenido editorial; y la acción primaria tiene foreground semántico por tema. La evidencia de fase 7 está en verificaciones/piloto-local.md.

### Actualización posterior — ADR-0026

El 2026-12-09 se aceptó ADR-0026 para cubrir `window.confirm()` dentro del límite visual del piloto. El componente compartido `BigsoConfirmDialogComponent` reemplaza las confirmaciones de retirar miembros y eliminar roles; la página conserva servicios, permisos y ejecución. La revisión visual y de comportamiento nativo del diálogo sigue siendo parte del gate integral de fase 7.
