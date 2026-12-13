# Objetivo aprobado de Bigso Design System con Spartan y patrones de TailAdmin

**Objetivo sustituido el 2026-12-11 por [Bigso UI P0](objetivo-bigso-ui-p0.md), según ADR-0031. Las 92 rutas no son criterio de cierre vigente. Este objetivo anterior no se declaró cumplido.**

**Estado aprobado y en ejecución.** Carlos Montes aprobó el alcance completo el 10 de diciembre de 2026. El cierre es único y requiere la evidencia indicada abajo.

## Dirección establecida el 10 de diciembre

- `bigso-design-system` conserva las definiciones, decisiones, inventario y documentación del sistema. `@bigso/ui` sigue siendo la biblioteca distribuible de componentes transversales que otros productos reutilizan, conforme al modelo de distribución aprobado. La referencia visual y su integración de prueba se ubican en `mi-bigso-frontend`, que consume esa biblioteca. La ubicación física y evolución del código de la biblioteca siguen los ADR aplicables; no se traslada ni elimina por esta aclaración.
- Spartan es la primera opción para primitivas, comportamientos, recetas y estilos. Seleccionar entre Maia y Luma comparando evidencia visual con la marca; colores corporativos Bigso y requisitos de accesibilidad prevalecen. Adoptar radios, bordes y sombras del estilo elegido, salvo que haya una necesidad de marca documentada.
- Las discrepancias entre el contrato anterior y esta dirección, incluidos iconos, deben resolverse y reflejarse en la fuente y los ADR. Los ejemplos de Spartan emplean Ng Icons y Lucide; confirmar la versión y las recetas concretas antes de migrar, sin afirmar que Spartan obliga a una biblioteca única.
- TailAdmin es referencia de estructura, tipos de página, distribución y composición. Para interacción se prefieren los comportamientos documentados de Spartan. El inventario previo contiene 92 rutas: evaluar y representar cada tipo y variación mediante una matriz finita, sin asumir equivalencia funcional con servicios externos.
- La referencia interactiva de componentes se propone dentro de `mi-bigso-frontend`, junto a la implementación que presenta; la documentación normativa permanece en el repositorio del sistema. Su tecnología específica se decidirá tras verificar las capacidades reales de Spartan y del proyecto; no se presupone que Spartan incluya un catálogo ejecutable propio.
- El comportamiento existente del menú de perfil debe preservarse. El modo oscuro sigue siendo requisito de tokens y componentes, sin imponerlo a todas las pantallas de producto.
- **Aclaración del 10 de diciembre:** se mantiene el modelo híbrido aprobado: Spartan Brain como dependencia, `@bigso/ui` para componentes transversales y componentes propios en cada producto cuando corresponda. La excepción del piloto ADR-0020 sigue vigente para sus componentes visuales. La instrucción de mantener definiciones en el Design System no elimina la biblioteca distribuible ni convierte al piloto en propietario exclusivo de los componentes compartidos.

## Objetivo

Construir un sistema completo de componentes, bloques, layouts y plantillas Bigso, distribuido para reutilización entre productos y basado en Spartan, con colores de `brand` y la estructura de las 92 vistas inventariadas de TailAdmin como referencia. La documentación y las decisiones residen en `bigso-design-system`; `@bigso/ui` distribuye las piezas transversales y `mi-bigso-frontend` alberga su referencia navegable y el piloto. Preservar el comportamiento existente del menú de perfil.

El resultado será una referencia funcional con datos locales de demostración, no una réplica de los servicios comerciales de TailAdmin. El catálogo de rutas se congela en el [inventario de 92 vistas](./tailadmin-angular-reference/inventario-vistas.md) existente; las vistas nuevas que aparezcan después quedan fuera de este objetivo.

## Evidencia y decisiones existentes

- ADR-0002 acepta Brain como dependencia, componentes compartidos en `@bigso/ui` y componentes propios en otros productos, con promoción explícita. ADR-0020 establece una excepción para `mi-bigso-frontend`: sus componentes visuales deben venir de `@bigso/ui`; el producto mantiene composición y lógica de negocio.
- ADR-0003 hace normativo el contrato vigente de `brand`. La homologación debe adaptar los nombres y semánticas requeridos por Spartan a valores Bigso; no crear otra fuente de valores. Cualquier cambio normativo requiere decisión y actualización de la fuente.
- El soporte declarado se limita a la combinación de consumidor registrada en `docs/compatibilidad.md`. La documentación actual de Spartan puede describir una versión distinta: verificarla frente a la combinación instalada antes de aplicar sus APIs o actualizar dependencias.
- Spartan distribuye Brain como dependencia y Helm como código de propiedad del proyecto. Su documentación describe variables para temas, estilos generados y un proceso distinto de actualización de Brain y Helm. Preferir su mecanismo documentado por componente y registrar versión, procedencia y modificaciones. [Introducción](https://www.spartan.ng/documentation/introduction), [temas](https://www.spartan.ng/documentation/theming), [actualización](https://www.spartan.ng/documentation/update-guide).
- [ADR-0029](../decisions/0029-iconografia-lucide-con-spartan.md) adopta Lucide en `brand` y conserva la verificación de consumidor como requisito para acreditar compatibilidad. [ADR-0030](../decisions/0030-maia-estilo-base-de-spartan.md) elige Maia con evidencia en ambos temas.
- El inventario identificó rutas y controles, pero no verificó todas las transiciones, datos y respuestas de cada control. Las seis rutas de layout no mostraron contenido textual; antes de definir su equivalente se investigará su presentación y se registrará cualquier límite observable.

## Alcance concreto

1. **Matriz de cobertura:** para cada una de las 92 rutas, identificar su equivalente Bigso, composición, componentes, estados, comportamiento observado, fuente Spartan o alternativa justificada, datos de demostración y evidencia. Revisar las interacciones aún no observadas cuando sean necesarias para entender la composición. La [matriz](../matriz-spartan-tailadmin.md) es la lista cerrada de entrega.
2. **Fundamentos:** adaptar semánticamente variables de tema Spartan a los tokens generados desde `brand`, en claro y oscuro; documentar correspondencias, ausencias, contraste y precedencia. Mantener los tokens independientes del framework. La responsabilidad de dark mode cubre tokens y componentes de `@bigso/ui`; cada producto decide su adopción global.
3. **Biblioteca:** reutilizar primero Brain, Helm y bloques oficiales apropiados; adaptar Helm al lenguaje Bigso y sus requisitos de accesibilidad, conservando procedencia. Distribuir componentes, bloques y layouts transversales mediante `@bigso/ui`, con entradas, salidas y espacios de composición documentados. Una alternativa propia requiere explicar qué necesidad no cubre Spartan y por qué. Conservar el comportamiento existente del menú de perfil y migrar imports si corresponde.
4. **Referencia navegable:** implementar las 92 rutas como pantallas de demostración con navegación, contenido representativo y acciones locales deterministas. Cada control incluido debe tener resultado demostrable o estar deshabilitado y explicado. Los componentes de interfaz deben venir de `@bigso/ui`; las pantallas ensamblan dichos componentes y datos ficticios. Gráficas, mapas, calendario, archivos y mensajería se limitan a las interacciones acordadas en la matriz, sin simular servicios de producción.
5. **Piloto:** adoptar en `mi-bigso-frontend` una muestra de cinco composiciones: dashboard, listado con tabla y filtros, formulario, diálogo de confirmación y navegación responsive con perfil. Utilizar rutas y funcionalidades existentes cuando correspondan, sin reemplazar flujos de negocio con datos de demostración. Registrar evidencia de consumo desde el paquete local. La selección concreta de rutas se documentará antes de tocar el piloto.
6. **Plantilla de aplicación administrativa:** entregar un punto de partida distribuible con layout administrativo, navegación, dashboard, listado y formulario de ejemplo, construido con `@bigso/ui`, datos ficticios y puntos de conexión para rutas, identidad, permisos y servicios del producto. Documentar instalación local, personalización, procedencia y actualización. La elección del mecanismo de distribución se fundamentará en la estructura real del workspace y en la documentación de Spartan; no presupone publicación ni exige una CLI propia.
7. **Documentación:** catálogo con API, dependencias, procedencia, estados, ejemplos, temas, accesibilidad, límites y mantenimiento; guía de uso, tabla de equivalencias de tokens y cobertura por ruta. Definiciones y decisiones en español; nombres de API y código se conservan.

## Trabajo y cierre único

Las fases ordenan dependencias y verificaciones internas. El objetivo se entrega completo y se cierra una sola vez; ninguna fase se presenta como entrega final independiente.

| Fase | Entregable y condición de paso |
|---|---|
| 1. Contrato y alcance | Matriz cerrada de 92 rutas, comportamientos observables y exclusiones; comparación de versiones y brechas de componentes. |
| 2. Decisiones | ADR de alcance aprobado y registro de estrategia Helm, homologación, estilo y migración de iconos. Elevar cambios de alcance o soporte que excedan la autorización actual. |
| 3. Fundamentos | Adaptador de tokens y temas, pruebas de generación y ejemplos claros/oscuros. Sin duplicar autoridad de `brand`. |
| 4. Componentes y referencia | Biblioteca, bloques, layouts y 92 vistas de la matriz; componentes y acciones documentados. |
| 5. Plantilla, piloto y cierre | Plantilla administrativa distribuible, cinco composiciones del piloto, evidencia de integración y revisión visual, matriz completa, documentación y lista finita de incidencias. |

## Criterios de aceptación y cierre

- Las 92 rutas tienen entrada individual en la matriz y una vista navegable, o una excepción concreta aprobada con motivo y alternativa. Ninguna se marca terminada solo por existir una ruta.
- Cada vista registra estructura, componentes, estados y acciones. Las acciones acordadas responden de forma observable con datos locales; las no implementadas están deshabilitadas y explicadas.
- Cada componente incorporado documenta su relación con Spartan, API, variantes y estados, incluyendo vacío, carga, error y deshabilitado cuando apliquen. No se afirma cobertura de estados inexistentes.
- El layout administrativo se consume desde `@bigso/ui` y permite aportar navegación, encabezado y contenido desde el producto, sin incluir permisos, rutas fijas ni servicios de negocio. La plantilla administrativa se entrega como código de partida reutilizable y documentado; se comprueba su instalación o copia en un consumidor local independiente, su compilación y personalización básica. La guía explica qué evoluciona al actualizar `@bigso/ui` y qué código mantiene el producto.
- Tokens y componentes de UI se verifican en claro y oscuro. Los controles operables cuentan con nombre accesible, foco visible y navegación por teclado; diálogos verifican foco, Escape y retorno del foco. Se comprueban áreas táctiles de 44×44 px según contrato y movimiento reducido donde aplique.
- Las pantallas de referencia y las cinco composiciones del piloto se revisan en escritorio y móvil; se documentan viewport, navegador, resultados y capturas. Tablas y superficies complejas deben permanecer utilizables con overflow controlado.
- Compilan biblioteca, referencia y piloto con la combinación exacta declarada; se instala el artefacto local en el consumidor y se ejecutan verificaciones automatizadas relevantes de los flujos acordados. Una ampliación de versiones exige evidencia de consumidor y actualización de matriz.
- Catálogo, guía, procedencia Helm, mapeo de tokens, ADRs y matriz de rutas están actualizados. Las incidencias abiertas se clasifican con impacto y responsable; cualquier incumplimiento de estos criterios bloquea el cierre salvo excepción aprobada.
- Se cierra después de revisar la matriz y aceptar el resultado. Nuevas rutas, variantes y mejoras descubiertas se registran aparte y no amplían automáticamente el objetivo.

## Límites

- No se incluyen backend, autenticación real nueva, pagos, envío de mensajes, servicios de IA, persistencia remota ni integraciones de terceros operativas. Sus pantallas pueden usar datos locales y estados de ejemplo.
- No se promete paridad de código, datos, recursos visuales ni servicios con TailAdmin. Sus patrones son referencia; Bigso define su propio lenguaje y contenido. Revisar licencias antes de reutilizar código o assets.
- No se publica ni depreca ningún paquete; no se declaran versiones compatibles adicionales sin sus gates. No se migra otro producto.
- No se exige dark mode global al piloto ni a otros productos. Sí se exige a los tokens y componentes de `@bigso/ui` incluidos.
- No se cambian ADR aceptados silenciosamente. El objetivo requiere revisión y decisiones explícitas en los puntos que modifican alcance, identidad, propiedad o versiones.

## Reglas para parar

- Comparar Maia y Luma con la misma paleta en botón, campo, tarjeta y shell. Elegir uno y registrar la evidencia y las diferencias que justifican la elección. Reabrir solo si hay una incompatibilidad reproducible o se incumple un criterio aprobado.
- Por cada bloqueo, hacer un diagnóstico inicial y un reintento dirigido si hay una hipótesis distinta. Si persiste, registrar evidencia e impacto, seguir con las tareas independientes y elevar únicamente los bloqueos que impidan cumplir un requisito obligatorio.
- Una vista alcanza su límite cuando coincide con su ficha de matriz y supera las verificaciones aplicables. Las variantes nuevas, integraciones reales y mejoras que excedan la ficha se registran aparte.
- Parar al quedar acreditados todos los criterios de cierre o cuando una restricción externa o una decisión no delegada impida avanzar en todos los requisitos pendientes. En el segundo caso, el objetivo sigue sin cerrar.
