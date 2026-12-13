# Verificación local del piloto

## Estado vigente del piloto — 2026-12-09

- Los ADR-0021–0026 aceptados están implementados en el contrato, los tokens y `@bigso/ui`. El piloto migró el sidebar, las acciones destructivas y la superficie CTA; la referencia `/design-system` ahora usa descripciones semánticas y `<bigso-button>` en sus ejemplos.
- Los SRI recalculados de los tarballs locales coinciden con `package-lock.json`: UI `sha512-QZhV/QwZ/m/BBX4K7MR4BPk9LQuncpQmLn6Hz4Mg+R/JrE4BWWPYG4A7fA1SRCUIsyct4rAG9B7Y77Ib9bD6GA==`; tokens `sha512-CWWSubSYQ5Lk1JNl+ffCvpfDDnYkXJXkHayyQcBSklCxcW5PQ19jdn3MmWj1uE7eOzNzcFAL1V7uaCqEioeThg==`.

### Actualización de verificación del encabezado — 2026-12-09

- `@bigso/ui` se reconstruyó y se reinstaló en `mi-bigso-frontend` con `npm ci --offline --legacy-peer-deps`; la operación terminó con 0 vulnerabilidades reportadas.
- El paquete instalado contiene el caption ligado al token tipográfico y la CTA móvil de 12 px; se eliminan las reglas anteriores de 6 px y 8 px.
- La suite E2E de referencia pasó 9/9 con servidor local en `127.0.0.1:4300` y Node 22.22.3; la revisión integral de los componentes aún no se considera completada.

### ADR-0026: diálogo compartido — 2026-12-10

- ADR-0026 fue aprobado por Carlos Montes el 2026-12-09. El componente `BigsoConfirmDialogComponent` usa `<dialog>` nativo, dos acciones de `BigsoButton`, tokens de superficie/texto y variante destructiva. El consumidor retiene la lógica de negocio.
- El piloto sustituyó los dos `window.confirm()` de IAM. Biblioteca: 40/40 pruebas unitarias y build. Piloto: `npm ci --offline --legacy-peer-deps` (0 vulnerabilidades reportadas), `npm run check` (arquitectura, lint, tipos, 6 pruebas y build de producción) pasaron.
- La primera E2E encontró el diálogo alineado al borde izquierdo en viewport móvil. Se cambió a posicionamiento fijo, centrado y ancho máximo `calc(100vw - 32px)`. La suite del diálogo pasó apertura, accesible name/description, Cancelar como foco inicial, 16 px de margen móvil, Escape, retorno de foco, cambio de superficie entre temas y confirmación.
- Ejecución de este corte: biblioteca UI 40/40 pruebas unitarias y build; piloto `npm ci --offline --legacy-peer-deps` (0 vulnerabilidades reportadas), arquitectura, lint, typecheck, 6 pruebas unitarias y build de producción; suite E2E de referencia 9/9. No se ejecutó aquí la suite E2E autenticada del portal ni se validó API/SSO.
- La referencia `http://localhost:4300/design-system#components` pasó Lighthouse snapshot con Accesibilidad 100/100, Best Practices 100/100, SEO 100/100 y Agentic Browsing 100/100 en móvil claro (375×812) y escritorio oscuro (1280×900), con `prefers-reduced-motion: reduce`. El layout móvil tuvo `scrollWidth` de 375 px; el ejemplo de código usa scroll interno. Se corrigieron los hallazgos de contraste y nombre accesible antes de la medición final.
- Continúa abierta la revisión visual/accesible completa de los 19 componentes en claro/oscuro y sus estados; también quedan sin prueba real Safari/iOS y API/SSO. No se publicó ningún paquete.

## Reconciliación de artefactos activos — 2026-12-07

- El tarball de `@bigso/ui@0.0.0-local` (`../@bigso/ui-angular/dist/bigso-ui-0.0.0-local.tgz`) tiene SRI `sha512-Hkl6Xll7Naj3XtOs49BczFT2BS+MQVqsKalHbzoif0eggy73NeLFPM0yn8pJ40fDD8qKP0lg7Yfnxzys90Swfw==`; coincide con `mi-bigso-frontend/package-lock.json`.
- El tarball aprobado de `@bigso/tokens@0.0.0-local` (`dist/adr-0019-body-muted/bigso-tokens-0.0.0-local.tgz`) tiene SRI `sha512-riQ/SEcMvW8oAZcxYM+mXNcR+omFMV9qw5RbvmLErU6DQmEg805iGzfxncUgZzXkq9nQPO7uxG754ISU0FNOEw==`; coincide con el lockfile del piloto.
- Se comparó el contenido desempaquetado instalado con ambos tarballs: 7/7 archivos de UI y 4/4 de tokens coinciden byte a byte. Esto reconcilió la matriz y los artefactos activos; los SRI distintos de apartados previos corresponden a cortes históricos. En ese corte no se reconstruyeron artefactos ni se ejecutó build; la validación posterior está registrada a continuación. No se publicó.

## Validación del snapshot actual — 2026-12-07

- `npm test` en `@bigso/ui-angular`: 3 archivos y 11 pruebas pasaron. `npm run build` también pasó con Node 22.22.3. ng-packagr mostró dos avisos no bloqueantes de condiciones `exports` que reescribe al empaquetar.
- En el piloto pasó `npm run check` completo con Node 22.22.3: arquitectura BES-015, lint, typecheck, 6 pruebas y build de producción.
- `npm run sync:baseline:check` y `npm run tokens:check` pasaron. Al ejecutar el `prepack` de tokens se generaron 258 tokens desde el contrato actual; las verificaciones históricas de 257 tokens quedan fechadas como evidencia previa.
- `npm pack` desde la salida recién compilada de UI y desde el paquete de tokens generó artefactos temporales en `/private/tmp`. Sus SRI fueron respectivamente `sha512-FWdHA5QQ7RBUxfSCxf61b3jpNF20Nmm0YInI5s02mmljFMgUSlLwzQeaGQowsXFeEJ9zOI7CvOwZXRn/8VdsIw==` y `sha512-riQ/SEcMvW8oAZcxYM+mXNcR+omFMV9qw5RbvmLErU6DQmEg805iGzfxncUgZzXkq9nQPO7uxG754ISU0FNOEw==`; ambos coinciden con el lockfile y la instalación actual del piloto. No se sustituyó el tarball ni se publicó.

## Casilla accesible y validación visual automatizada — 2026-12-07

- `BigsoCheckboxComponent` incorporó estados indeterminado y error conforme al contrato canónico: `aria-checked="mixed"`, `aria-invalid`, asociación de ayuda/error mediante `aria-describedby` y salida del estado al interactuar con el control nativo. La apariencia usa tokens semánticos y conserva el objetivo táctil de 44 px.
- Pasaron 12 pruebas unitarias de UI, el build de UI y `npm run check` del piloto (BES-015, lint, typecheck, 6 pruebas y build). Tras instalar el tarball, su SRI coincide entre artefacto y lockfile: `sha512-Hkl6Xll7Naj3XtOs49BczFT2BS+MQVqsKalHbzoif0eggy73NeLFPM0yn8pJ40fDD8qKP0lg7Yfnxzys90Swfw==`; los 7 archivos instalados de UI coinciden byte a byte con el tarball.
- Playwright pasó 7/7 pruebas de `tests-e2e/design-system.spec.ts`, incluida la casilla en estado mixto, navegación con Espacio, error accesible y objetivo táctil. Los resultados se escribieron en `/private/tmp/mi-bigso-pw-results` porque el sandbox no permitió escribir en `test-results/`; fue necesario ejecutar el servidor Angular local fuera del sandbox.
- Esta evidencia cubre el contrato e interacción de la casilla y las rutas del landing; no cierra la revisión visual/accesible de todos los componentes ni los gates ADR-0021/0022. No se publicó.

## Auditoría adicional del límite del piloto — 2026-12-07

- La revisión independiente de los 17 componentes exportados no identificó brechas nuevas de tema oscuro, ARIA, movimiento reducido ni área táctil fuera de los asuntos de ADR-0021/0022. Fue una auditoría estática; no equivale a una inspección visual y medición de contraste completa.
- En `mi-bigso-frontend`, se corrigió la lista de miembros para que exponga una lista con elementos de lista, sin mezclar roles de tabla con tarjetas. También se retiraron dos reglas CSS globales que alcanzaban los `label` internos de `BigsoCheckboxComponent` y `BigsoTextFieldComponent`; el producto conserva la distribución de tarjetas/campos y `/ui` controla la presentación de sus controles.
- Tras esos cambios pasó `npm run check` con Node 22.22.3: arquitectura BES-015, lint, typecheck, 6 pruebas y build de producción. No se cambió autenticación, API ni comportamiento de negocio.

## Alcance ampliado — 2026-12-07

La ampliación aceptada de ADR-0020 fija que todos los componentes visuales de interfaz usados por `mi-bigso-frontend` deben venir de `@bigso/ui`; las páginas conservan contenido, lógica y composiciones de producto. El inventario estático posterior confirma que los enlaces del piloto ya usan `BigsoLinkComponent` y que solo quedan dos botones destructivos locales, sujetos a ADR-0022. La revisión funcional y visual por componente sigue pendiente; la fase 7 permanece abierta.

**Fecha:** 2026-12-06. **Alcance:** prueba de integración local, sin publicación ni cambio de autenticación en `mi-bigso-frontend`.

## Revisión manual del shell — 2026-12-07

- Se abrió `/portal/roles` con un mock local y datos ficticios, sin proveedor SSO. En viewport 390×844, `BigsoSidebarComponent` mostró su drawer; `Shift+Tab` desde el primer enlace llegó al último y `Tab` desde el último volvió al primero. Escape cerró el drawer y devolvió el foco a «Abrir menú». La navegación a `/portal/account` cerró el drawer y enfocó el encabezado `Mi cuenta`.
- La comprobación detectó que Escape dejaba el foco en un enlace del sidebar oculto. La causa era consultar el componente `bigso-button` como si su referencia de plantilla fuera un `ElementRef`; el host actualiza esa consulta con `@ViewChild('menuToggle', { read: ElementRef })` en `mi-bigso-frontend/src/app/layout/portal-shell.component.ts`. El build de desarrollo recompiló y la verificación manual posterior confirmó el retorno al botón.
- Una segunda sesión usó un fixture local separado con seis aplicaciones ficticias. El control `+2` anunció «Mostrar 2 aplicaciones adicionales», y al expandirlo expuso `aria-expanded` y el grupo «Otras aplicaciones» mediante `aria-controls`. Escape cerró el menú y devolvió el foco al trigger.
- La inspección visual mostró que el popup tapaba el texto de estado y que la última acción podía quedar por debajo de la ventana a 1280×720. En `@bigso/ui`, el grupo de overflow ahora sigue el flujo del menú y el panel de perfil limita su altura con scroll interno en cualquier viewport. La vista posterior dejó visible «Conectado en 6 aplicaciones»; al tabular desde `+2`, se llegó a «Cerrar sesión» y a «Salir sólo de Mi BIGSO», que quedó enfocado y visible tras el scroll.
- Se recompiló `@bigso/ui@0.0.0-local`, se creó su tarball y se actualizó la instalación local del piloto. El SRI del tarball, el lockfile y el paquete instalado coincide: `sha512-V3AaHdMR0eUzmKqmPCnXrNCbVsA2NQIbjUJiaWsnj218+nJrk9xpzuewQMokpcnhs1et7zrgRLIqby1achJBIg==`. Pasaron `npm run typecheck` y `npm run build` de producción del piloto con el tarball actualizado; el preview compiló y la revisión manual confirmó el paquete instalado. No se publicó.
- La revisión técnica delegada del CSS del menú no encontró hallazgos bloqueantes: confirmó que el grupo no cubre el texto, el scroll alcanza las acciones inferiores y la relación ARIA se conserva. Recomendó completar inspección en tema claro y viewport estrecho; la verificación posterior cubrió ambos puntos.
- El overflow y las acciones del perfil se comprobaron en tema oscuro a 1280×720 y en tema claro a 375×812; en ambos, el grupo quedó dentro del panel y la acción final pudo enfocarse con Tab. Esta cobertura no equivale a verificar todos los componentes de fase 7 ni el sidebar y los formularios en ambos temas; la revisión del disclosure está registrada abajo.
- Los servidores temporales `4202`, `4302` y `4303` iniciados para estas revisiones se detuvieron. El mock preexistente en `127.0.0.1:4301` no fue detenido ni modificado.

## Integración local de tokens aprobada por ADR-0018

- Se generó `@bigso/tokens@0.0.0-local` desde el contrato sincronizado de `brand` v2.3. `npm run tokens:pack` completó sincronización, generación y empaquetado. Tarball: `dist/bigso-tokens-0.0.0-local.tgz`; SHA-1 `e083f241f93bbeca1492c8b31e3e34ddd3cdcc13`.
- `@bigso/ui@0.0.0-local` declara el peer obligatorio `@bigso/tokens@0.0.0-local`; su tarball se reconstruyó localmente y no se publicó. SHA-512: `sha512-I2ydcptj4kxJMK7uT2DfYhFRqE+YKrcPLUuh2BU3QSsABoxzAOA7qzYVbWi6kHUAjGCpK2X8TDCKANCbtrKDzw==`.
- En la integración anterior a ADR-0019, el piloto instaló el tarball local de UI y el tarball previo de tokens identificado por SHA-1 `e083f241f93bbeca1492c8b31e3e34ddd3cdcc13`. `src/styles.css` importa `@bigso/tokens/tokens.css` una sola vez. El CSS generado local permanece como rollback, pero `angular.json` excluye ese archivo de assets de producción para que no se distribuya una segunda copia.
- La instalación inicial del piloto usó `--legacy-peer-deps --ignore-scripts`. Después, `npm ls @bigso/ui @bigso/tokens @angular/common @angular/core @ng-icons/core @ng-icons/heroicons rxjs` pasó sin flags que omitan peers y mostró las versiones fijadas; el árbol tiene el peer de tokens deduplicado bajo Bigso UI.
- **Validación estricta del par de paquetes:** se creó un consumidor temporal mínimo que depende de los tarballs reales de `@bigso/ui@0.0.0-local` y del tarball actualizado de `@bigso/tokens@0.0.0-local`, además de las versiones peer exactas de Angular, `@ng-icons` y RxJS. `npm install --package-lock-only` y `npm ci --ignore-scripts` pasaron sin `--legacy-peer-deps`; `npm ls` confirmó los peers deduplicados y sin conflicto. No se modificó el piloto.
- **Límite del lockfile completo del piloto:** al validar una copia temporal con `npm ci --dry-run`, npm indicó que su lockfile no contiene el conjunto de peers opcionales/resueltos (`express`, `chokidar` y dependencias transitivas). Ese lockfile proviene de la instalación previa con `--legacy-peer-deps`. La instalación limpia de la aplicación completa requiere regenerar y revisar su lockfile; no se cambió porque implicaría adoptar el nuevo paquete en el consumidor.
- El CSS optimizado incluyó las variables `--color-ink`, `--color-body-muted` y `--color-text-tertiary` (tres apariciones de cada una) y conservó reglas de tema. El asset local excluido no aparece en la salida `dist`. El CSS del tarball aprobado se extrajo en un fixture temporal y se inspeccionó en Chrome DevTools: sin clase explícita, la media `prefers-color-scheme` selecciona el valor claro u oscuro esperado; `.light` fuerza claro incluso con sistema oscuro y `.dark` fuerza oscuro incluso con sistema claro. Esto verifica precedencia de tokens, no adopción del tarball en el piloto.
- La compilación local del paquete de UI emitió avisos existentes de orden de condiciones `exports`; no impidieron generar el tarball ni compilar el consumidor.
- Ningún paquete se publicó. `0.0.0-local` no decide la versión pública inicial.
- Después de aprobar ADR-0019, se regeneraron `brand/theme.css`, `dist/tokens.css` y `packages/tokens/dist/tokens.css`; `tokens:check` pasó y el baseline volvió a coincidir con los 10 archivos fuente. Se generó el tarball aprobado en `dist/adr-0019-body-muted/bigso-tokens-0.0.0-local.tgz`, SHA-1 `a4384a12cd5eaf04244a5278ccf5dc56cc975202`, SRI `sha512-m2KAlf97N6AgZl/KuHhPtB4oLPNAV1KibzaeFYNqF4oIU0RGVHg3Xnl/Pmz1IhcBS+/dTc/pITaqwjGqTcy4pw==`. Su instalación estricta pasó en el consumidor temporal mínimo descrito arriba.
- No se instaló ese artefacto en el piloto. Su lockfile conserva el SRI anterior `sha512-orlhooKbAXlZhEfK9B+ODPLsNBn9/YMd6VonHzmyjXX4uFuIjt8TqAeaeTjzoUGf79ZeonokGi7oBilMrin2iw==`. Se restauró el tarball anterior en `dist/bigso-tokens-0.0.0-local.tgz` con el SHA-1 registrado `e083f241f93bbeca1492c8b31e3e34ddd3cdcc13`, para conservar esa referencia hasta que se apruebe la adopción del cambio en el piloto.

## Evidencia

- `npm run sync:baseline:check` y `npm run sync:baseline:check -- --source /Users/cmontes/BIGSO/brand` confirmaron que los diez archivos derivados coinciden con la fuente `brand`.
- `npm run tokens:check` confirmó que `dist/tokens.css` coincide con el generador y el contrato sincronizado.
- Tras aceptar ADR-0014, `peerDependencies` de `@bigso/ui` se limitaron a Angular 22.3.0, `@ng-icons` 29.10.0 y RxJS 7.8.2; `package-lock.json` de la biblioteca coincide.
- Con Node 22.22.3, `npm run build` compiló `@bigso/ui@1.0.1` y `npm pack --pack-destination dist` generó el tarball local. SHA-1: `304d69d0804e308362c0abbd326ee5de002c92bc`; integridad: `sha512-PTa5aj01su39wvwnWj22eqF/kw1+lH4qBdD49rs4QkD1zc134PqsNPK5YbQEW9pm0kJzQv+6aZAnK5Ja5MHAhg==`. No se publicó.
- `npm install --offline --no-save --no-audit --no-fund --ignore-scripts` instaló el tarball en el piloto. La entrada correspondiente de su lockfile se sincronizó con peers e integridad del artefacto. La instalación offline inicial se ejecutó con Node 22.17.0 y mostró avisos `EBADENGINE`; el build final se ejecutó con la versión compatible.
- La auditoría estática posterior encontró dos botones (`.tenant-list button` y `.more`) sin color de texto definido. Ambos ahora usan `--bigso-ink`, evitando depender del color por defecto del navegador. También se retiraron 21 fallbacks de color y dos de sombra: el componente usa tokens del contrato, en línea con la regla que prohíbe colores inline y la guía que exige cargar los tokens. La búsqueda estática no encontró hex ni `hsl()` en el CSS del componente. Con Node 22.22.3 y Angular 22.3.0, el build de producción de `mi-bigso-frontend` terminó con éxito consumiendo el tarball local actualizado; su lockfile conserva la integridad del artefacto. No se ejecutaron pruebas automatizadas.
- `tsc --noEmit -p tsconfig.app.json` pasó en `mi-bigso-frontend`.
- El build de producción de una copia temporal del piloto pasó con Angular 22.3 y Node 22.22.3. La salida quedó en `/private/tmp/bigso-ds-pilot-production-check`.
- El preview se ejecutó en `127.0.0.1:4201` desde una copia temporal de `mi-bigso-frontend`, con `local-preview=1`, datos ficticios y el paquete local instalado. No se usó el proveedor de autenticación real.
- Solo en esa copia temporal, el servicio simula cambio de tenant y logout con 1,2 s de demora para mostrar los estados pendientes. No se modificó el servicio del producto para agregar estas simulaciones.
- La interfaz y el menú compartido se observaron en claro y oscuro. En viewport 375×812, el fondo/texto computados del menú fueron `rgb(255, 255, 255)` / `rgb(15, 23, 42)` en claro y `rgb(2, 6, 23)` / `rgb(248, 250, 252)` en oscuro. La tarjeta midió 592 px y quedó dentro del viewport.
- La inspección estática detectó contraste insuficiente en el texto secundario, los avatares y el tooltip de aplicaciones. El componente ahora usa pares semánticos de tokens para avatar y tooltip, y `color-body` para texto secundario. Razones calculadas con los tokens del piloto: texto secundario sobre superficie 7.58:1 claro / 7.87:1 oscuro; avatar 7.07:1 / 6.37:1; tooltip 17.04:1 en ambos temas. Cumplen WCAG 2.1 AA para texto normal (4.5:1) y controles gráficos (3:1).
- Auditoría estática final del componente: badges, feedback, estados hover, overflow y foco alcanzan sus umbrales de contraste en ambos temas. Se corrigió el color de texto no definido en `.tenant-list button` y `.more`; se retiraron fallbacks de color/sombra por la regla del contrato que prohíbe colores inline. La guía del paquete exige que el host cargue tokens.
- Tras reconstruir e instalar el tarball final, la vista local mostró el selector de tenant en ambos temas. Los estilos computados de `.tenant-list button` fueron `rgb(15, 23, 42)` en claro y `rgb(248, 250, 252)` en oscuro; `.more` combinó `rgb(15, 23, 42)` sobre `rgb(226, 232, 240)` en claro y `rgb(248, 250, 252)` sobre `rgb(51, 65, 85)` en oscuro. El preview usa datos ficticios.
- En el preview temporal se añadieron cinco aplicaciones ficticias para hacer visible el desbordamiento; el tooltip se observó abierto en ambos temas. Esos datos no se incorporaron al producto.
- En 320×568, la tarjeta limita su alto a 480 px y el último logout queda accesible con teclado: Tab desplaza el contenedor interno hasta dejar el botón enfocado dentro del panel. En 375×812 no requiere scroll interno.
- Al seleccionar `Grupo Atlas`, el menú deshabilitó temporalmente las acciones mientras esperaba y luego el tenant actualizado apareció en el menú y en la página.
- En logout, el menú mostró `Cerrando sesión…` y deshabilitó las acciones. El alcance de aplicación navegó a sign-in; el alcance global guardó el estado simulado y navegó al sign-in local. Ambos fueron resultados ficticios, sin llamadas reales a API o SSO.
- El drawer propio se observó a 375×812 px con datos ficticios: expone un diálogo modal, recibe foco en el primer enlace cuando termina la transición CSS, mantiene el foco dentro al usar Shift+Tab desde el primer enlace y Tab desde el último, y al cerrar con Escape devuelve el foco al botón disparador.
- Al activar `Mi cuenta` desde el drawer, la navegación a `/portal/account` cerró el panel.
- El sidebar propio y sus enlaces se observaron en la interfaz y el árbol de accesibilidad. El enlace activo expone `aria-current="page"`.

## Límites de esta verificación

- Las variantes claro/oscuro del preview se forzaron solo para inspeccionar los tokens y el componente compartido; no implican que `mi-bigso-frontend` deba ofrecer un modo oscuro global en producción (ADR-0013). El drawer mostrado con superficie azul oscura es un componente propio del piloto.
- La prueba no establece compatibilidad general con todo el rango de Angular declarado por la biblioteca; solo demuestra integración con el consumidor Angular 22.3 actual. Los estilos de `@bigso/ui` requieren que el host cargue los tokens, según la guía del paquete.
- La demora y las respuestas de tenant/logout fueron simuladas; la prueba no verifica autorización, cookies, respuestas API ni integración SSO reales. Esos contratos permanecen bajo responsabilidad del producto y su backend.
- La vista móvil mostrada en el preview usa estilos oscuros; es una inspección visual local del componente propio y no define una obligación de modo oscuro para el producto. ADR-0013 limita la garantía del sistema a los tokens y componentes compartidos de `@bigso/ui`.
- Los previews permanecen en las pestañas locales del navegador; la copia temporal no forma parte del repositorio.

## Resultado

La evidencia de esta sección corresponde al estado registrado el 2026-12-06; la adopción del par de tokens anterior a ADR-0019 y la falta de componentes del piloto en `@bigso/ui` eran limitaciones de ese corte. La actualización del 2026-12-07 que sigue sustituye esas conclusiones para el estado actual.

## Actualización de adopción local — 2026-12-07

- `mi-bigso-frontend` instala `@bigso/tokens@0.0.0-local` aprobado por ADR-0019 desde `../brand/bigso-design-system/dist/adr-0019-body-muted/bigso-tokens-0.0.0-local.tgz`; integridad registrada: `sha512-m2KAlf97N6AgZl/KuHhPtB4oLPNAV1KibzaeFYNqF4oIU0RGVHg3Xnl/Pmz1IhcBS+/dTc/pITaqwjGqTcy4pw==`.
- El piloto instala `@bigso/ui@0.0.0-local` desde el tarball local; integridad registrada al completar la adopción de tokens: `sha512-4cCCX2jB7euBhuTmM/9Db/wXZLMwT3Shk+VmOAOW23rCJAbb7ExqmKujSCMNx8bp9O4gjzAC91qXsdtP6mUO+Q==`. Sus peers exactos resuelven con Angular/Router 22.3.0, `@ng-icons` 29.10.0 y RxJS 7.8.2. La revisión técnica y actualización del tarball se detallan abajo.
- Las páginas y la composición de la aplicación permanecen en el piloto. El encabezado y el sidebar reutilizables ahora se importan de `@bigso/ui`; se retiraron sus implementaciones locales y una primitiva Spartan local que ya no tenía uso. El contrato de procedencia y estado **Piloto** está en ADR-0020 y el catálogo.
- `npm run typecheck` y el build de producción del piloto pasaron con Node 22.22.3. El build de la biblioteca Angular también pasó.
- Inspección en navegador a 375×812: header y sidebar sin desbordamiento horizontal; navegación móvil; modos claro/oscuro y movimiento reducido; foco inicial, límites de Tab y Shift+Tab, cierre con Escape y restauración del foco, y cierre del drawer al navegar. La ruta protegida se mostró con `window.env` apuntando a un mock temporal local con datos ficticios. Esto valida presentación e interacción del shell, no autenticación, SSO ni servicios/backend reales.
- No se publicó ni deprecó ningún paquete. Los tres componentes permanecen **Piloto**; esta adopción local no los declara estables ni amplía la matriz de versiones soportadas.

En ese corte intermedio se registró la adopción inicial de tokens y shell; la ampliación posterior de ADR-0020 y la migración de interfaz que sigue acotan su alcance. Ese registro no cierra la fase 7.

## Revisión técnica de componentes — 2026-12-07

La revisión delegada de los fuentes detectó que el sidebar usa colores literales y variables no definidas por `brand`, además de depender de un override CSS del piloto; también encontró que el menú de perfil no bloqueaba todas sus acciones durante operaciones pendientes, representaba tenants como un `listbox` sin teclado de flechas y no movía el foco al abrirse. El header requería targets desktop de al menos 44 px y su clon de medición debía quedar fuera del árbol accesible.

- Implementado en `@bigso/ui`: bloquear acciones del perfil/configuración/ayuda mientras `busy`, mover el foco al abrir el diálogo, usar botones nativos para las opciones de tenant, corregir los nombres accesibles, elevar los enlaces desktop a 44 px y marcar como inerte/oculto el clon de medición. También se sincroniza el estado ARIA del menú móvil con el evento nativo `details.toggle`. Se corrigió el harness existente de Vitest para crear el componente dentro del contexto de inyección y se añadió cobertura del bloqueo global. Las cinco pruebas y el build de la biblioteca pasaron.
- Los CTA del header del piloto también tienen targets de al menos 44 px. Se generó un tarball local final de UI con SRI `sha512-P5EAtWgxKN8ByiaXTUjOq7tl3mst81OUG/J2f4HrwYCZW4h8pvDAAmY1Ue3M0nKjhLK3lSkFEBzo2y+a8hYPeA==`; `package.json`, lockfile y `node_modules` del piloto resuelven ese artefacto y el SRI coincide byte por byte.
- Con Node 22.22.3, `npm run typecheck` y el build de producción de `mi-bigso-frontend` pasaron después de instalar ese tarball.
- En navegador a 375×812, el resumen del header mide 44×44 px; al abrir menú, expone `aria-expanded=true` y el nombre “Cerrar navegación”, con `scrollWidth=375`. En portal con el mock local, el ProfileMenu enfoca el botón de tenant al abrir y Escape devuelve el foco al trigger. Durante un cambio de tenant demorado 1,2 s, `aria-busy=true` y se deshabilitan Perfil, Configuración, Ayuda y logout. El drawer móvil expone diálogo modal, enfoca el primer enlace, Escape cierra y restaura el foco al trigger, sin overflow. A 1280×900, enlaces desktop y CTA del header miden al menos 44 px y no hay overflow.
- La medición adicional del landing confirmó en 375×812 que el resumen móvil y CTA miden 44×44 px y 44 px de alto, respectivamente; a 1280×900 los enlaces desktop midieron 44/55/44 px y el CTA 44 px. `scrollWidth` coincidió con el viewport en ambos tamaños.
- La respuesta de tenant del mock no cambia realmente el contexto y sus datos son ficticios; no se probó autenticación, SSO ni backend. Las observaciones anteriores validan presentación e interacción local.
- **Pendiente de decisión:** el sidebar pide variables de color ausentes y tiene colores HSL/hex de respaldo. El ADR-0021 propone formalizar su paleta semántica en `brand`; hasta que se decida, no se ha cambiado el contrato ni el CSS de esa paleta.
- En consecuencia, los arreglos de interacción ya están empaquetados e instalados, pero la fase 7 permanece abierta hasta resolver ADR-0021, retirar el override de color del piloto y verificar el sidebar con tokens canónicos sin configuración local. No se publicó ni deprecó ningún paquete.

## Migración del primer control visual — 2026-12-07

- Se añadió `BigsoButtonComponent` (`bigso-button`) a `@bigso/ui`, con variantes primary/secondary/ghost, tamaño medium/large, ancho completo, contenido de ícono al final, estados disabled/loading (`aria-busy`), foco visible y movimiento reducido. El control interno es un `<button>` nativo y por defecto `type="button"`.
- Se migró el botón de acceso de `mi-bigso-frontend` a `BigsoButtonComponent`. La composición de acceso, invocación de SSO, estado de loading, mensajes, rutas y navegación permanecen en el producto. Se retiraron del piloto los estilos del botón que ya son propiedad del componente; queda solo el ancho dentro de su composición.
- El componente consume `@bigso/tokens`; el contraste de texto sobre la marca es 6,30:1 en claro y 6,76:1 en oscuro según los tokens instalados. La inspección browser a 1280×900 en claro/oscuro y 375×812 en claro verificó ancho de composición (334 px desktop/277 px móvil), altura de 48 px, foco de 2 px y ausencia de overflow.
- Con Node 22.22.3 pasaron siete pruebas de UI, `npm run typecheck` y build de producción del piloto. El tarball local de `@bigso/ui` quedó instalado con integridad `sha512-cvo8HvjA5vf4loegy4vtRiu+N0Yl8Q+k96UDXuRhBB0B03AUEEnVSIYt3rUsOBETsgYSq8lAsHv63smMMixnIg==`, que coincide con el archivo generado. No se publicó.
- **Pendiente ejecutivo ADR-0022:** el contrato de la variante destructiva actual no llega a AA (3,67:1); la variante se excluyó de la API mientras se define su nuevo contrato. El componente no ofrece aún esa variante.
- La migración de botones destructivos, enlaces con apariencia de botón, tarjetas métricas/editoriales, filas de producto, avisos/carga y controles del shell continúa pendiente; fase 7 no cerrada. ADR-0021 sigue bloqueando el cierre de tokens del sidebar. No se probó flujo real de SSO/backend.

## Migración de controles IAM — 2026-12-07

- Se añadieron a `@bigso/ui` `BigsoTextFieldComponent`, `BigsoSelectComponent` y `BigsoCheckboxComponent`. Son presentacionales: emiten los cambios y dejan la propiedad de valores, opciones, operaciones, permisos y modelos a la página host. Los controles nativos conservan semántica de HTML, etiquetas, asociación de mensajes de ayuda/error, foco visible, estados disabled y tokens claro/oscuro.
- Se migraron los campos de cuenta/organización, entrada de usuario/rol inicial, asignación de aplicaciones y selectores de roles de las páginas IAM. Se retiró `FormsModule` de ese módulo: el host mantiene valores con `value/valueChange` y `checked/checkedChange`; no se agregó dependencia de formularios a `@bigso/ui`.
- Con Node 22.22.3 pasaron once pruebas de biblioteca y build de `@bigso/ui`; typecheck, build de producción y resolución de peers pasaron en el piloto. El lockfile se sincronizó al tarball de doce componentes. SRI de UI: `sha512-iwuW7pzx0/UkQ7ExiGpxagOu7Kvqs++1A2oaFcU5RXSc2DtdS8dXucEuKGwtLt1yX5ZC2fHkHQKxVvw/sKgSpA==`.
- `BigsoPanelComponent` migró las superficies de cuenta, organización, equipo, roles, dashboard y productos. En `/portal/roles`, sus estilos computados usaron superficie blanca `rgb(255, 255, 255)` con preferencia clara y `rgb(2, 6, 23)` con preferencia oscura; el borde y radio vinieron de tokens. A 375×812 no hubo overflow. El servidor del preview y el mock fueron detenidos tras la inspección.
- `BigsoCardComponent`, `BigsoStatusComponent` y `BigsoEmptyStateComponent` migraron tarjetas de datos/módulos, indicadores de disponibilidad/estado y resultados vacíos en IAM/dashboard/productos. La vista `/portal/products` con mock comprobó roles de estado y su texto accesible; en claro (1280×900) y oscuro (375×812) no hubo overflow. Contraste de insignias: `Disponible` 5,21:1 claro / 11,90:1 oscuro; `No disponible` 4,84:1 / 10,82:1. El estado vacío expone `role="status"`. Las APIs y datos usados fueron ficticios.
- `BigsoNoticeComponent` reemplazó los contenedores locales de error/estado/carga en inicio de sesión, launch, IAM, dashboard y productos. La inspección confirmó `role="status"` y `aria-live="polite"` para un éxito visible, y que el host con `[hidden]` no ocupa espacio. Las respuestas del mock fueron ficticias.
- La revisión browser de `/portal/roles` con respuestas ficticias verificó nombres/labels accesibles, rol protegido de solo lectura, estado de guardado y el valor editado (`Lectura segura`) en el mock de `PUT /api/portal/roles/r2`. A 1280×900 y 375×812, claro y oscuro, no hubo overflow; los botones Bigso UI midieron al menos 44 px. No se verificaron todas las páginas IAM ni APIs reales. La fase 7 continúa abierta. No se publicó el tarball.

## Enlaces CTA de la landing — 2026-12-07

- Se añadió `BigsoLinkComponent` (`bigso-link`) a `@bigso/ui`, con enlace nativo, variantes primary/secondary/quiet, forma rounded/pill y uso de `RouterLink` para destinos internos entregados por el host. La página conserva destinos, anclas, contenido y composición; los CTA destacados ya no usan estilos locales de botón.
- El catálogo, ownership, guía de uso, ADR-0020, roadmap y propuesta de migración registran el nuevo componente. El catálogo pasa a trece componentes, todos en estado Piloto.
- Se compiló y empaquetó localmente `@bigso/ui`; después se instaló el tarball final en `mi-bigso-frontend`. SRI: `sha512-E8vWerN0x1bJ0FHCVVyxDnViWtiRaNT2K0QwCQCP7ZjnlcYw3moT1ECZbW5Ixae0On7we8vQD8O7blHEDMdiFQ==`, coincidente con el lockfile.
- Con Node 22.22.3 pasaron `npm run typecheck` y `npm run build` del piloto. No se hizo una verificación visual/browser de esta nueva pieza en este corte. No se publicó el paquete.
- Permanecen controles de shell, botones destructivos, tarjetas métricas/editoriales y filas de producto locales; las decisiones ADR-0021 y ADR-0022 continúan pendientes.

## Superficies métricas, filas de producto y shell — 2026-12-07

- Se añadió `BigsoProductLinkComponent` para nombre, descripción, marca y destino de aplicaciones/productos; el catálogo queda en catorce componentes Piloto. El piloto lo consume en dashboard, aplicaciones IAM y productos; mantiene los datos y las URLs en sus páginas. Se retiraron los estilos locales de superficie/enlace de esas filas.
- Las tarjetas métricas del dashboard ahora usan `BigsoCardComponent` para su superficie; iconos, valores, texto y distribución siguen siendo composición de esa página.
- El backdrop del drawer móvil quedó dentro de `BigsoSidebarComponent`; `BigsoButtonComponent` ahora acepta `ariaExpanded` y `ariaControls` para el trigger. Se retiró el HTML y CSS del control/backdrop del piloto.
- Los CTA de la página `design-system` usan `BigsoLinkComponent` y se eliminaron los estilos locales `.ds-button`.
- La biblioteca se reconstruyó y empaquetó localmente. `npm ci --legacy-peer-deps` y el build de CI pasaron con el baseline exacto; el flag evita intentar descargar el peer local no publicado `@bigso/tokens@0.0.0-local`. Con Node 22.22.3 pasaron `npm run typecheck` y `npm run build` del piloto tras consumir el artefacto final. SRI: `sha512-bJZs0azbKjwa8eo9zYrrk9yc8D++TRrpBkeUHaPxUXH6iM3CGcerehGsafqb//kt+sDbfGfkoeKtdGRbvOpBKw==`, idéntico al valor del lockfile. No se publicó.
- Restan los botones destructivos (ADR-0022) y la decisión ADR-0021 de tokens del sidebar. Las ilustraciones estáticas/editoriales permanecen como composición de página.

## Baseline real de compilación y paquete — 2026-12-07

- La auditoría detectó que el repositorio de biblioteca declaraba peers Angular 22.3 pero compilaba con Angular 18.2, ng-packagr 18.2 y TypeScript 5.5. Se fijaron devDependencies a Angular 22.3.0, ng-packagr 22.3.0, TypeScript 6.0.3 y RxJS 7.8.2, usando Node 22.22.3. El build real de la biblioteca pasó con ese baseline.
- ng-packagr 22 genera declaraciones en `dist/types/bigso-ui.d.ts`; el manifiesto raíz aún apuntaba a `dist/index.d.ts`. Se corrigieron `typings` y `exports.types`, se reconstruyó el tarball y el piloto lo instaló desde archivo local.
- El typecheck y build de producción de `mi-bigso-frontend` pasaron con el tarball final. SRI: `sha512-qUzkS2jb9PlXsXh8AgX8UmM/V85ivSPE/ERH8FR8syw726Qs88FBOqkAhnyF0c/w0r1ZgUmSyqXKzsZ4M8lGhg==`; el lockfile coincide byte por byte.
- No se ejecutó la suite de pruebas después de añadir `BigsoLink` y `BigsoProductLink`. Tampoco se hizo revisión browser de `BigsoProductLink` ni del nuevo backdrop móvil; la inspección CUA más reciente solo confirmó el árbol accesible de la landing y sus CTA.
- `npm audit` en la biblioteca registró 56 hallazgos en el árbol de desarrollo/build: 32 moderados, 21 altos y 4 críticos; `npm audit --omit=dev` reportó cero. Los críticos incluyen Vitest 2.1.9 y su actualización correctiva exige Vitest 5.1.2 (salto mayor). No se cambiaron estas dependencias ni se ejecutaron pruebas. El árbol de desarrollo requiere revisión antes de preparar un release.
- Se retiró del workflow de `@bigso/ui-angular` el job que ejecutaba `semantic-release` automáticamente en cada push a `main`; ahora ese workflow solo valida commits, pruebas y build con permiso `contents: read`. Falta preparar el flujo manual de release requerido por ADR-0016. El peer de `@bigso/tokens` continúa en `0.0.0-local`, así que el paquete no es publicable todavía.


## Migración de cards y etiquetas al UI — 2026-12-07

- La revisión del landing encontró que `.product-card` reemplazaba localmente borde, radio y fondo de `BigsoCard`; también había overrides del enlace proyectado. Se retiraron esos estilos visuales y se conserva en el host la distribución de la grilla y el contenido editorial de cada producto.
- Se añadió `BigsoBadgeComponent` para etiquetas pasivas, con colores `color-badge-brand-surface` y `color-badge-brand-text`. Se migraron “PRODUCTO BIGSO”, “CONECTIVIDAD” y “Rol protegido”; la comunicación de disponibilidad sigue usando `BigsoStatusComponent`.
- La tarjeta y la etiqueta se inspeccionaron a 375×812 en ambos temas. En claro, `BigsoCard` mostró fondo/borde claros y el badge de marca fue visible; en oscuro, la tarjeta y el badge adoptaron tokens oscuros. El foco/navegación del landing no cambió.
- El build de `@bigso/ui` pasó. El tarball local en `@bigso/ui-angular/dist` y el lockfile del piloto coinciden en SRI: `sha512-icFR3TDp+to+5x1DSF1V45OllqPxZBnNpMgGOXhtr5xHjBQdoKINzU5NYZQchloTjezV6zG1WhNvOhmgjYLGkg==`. Después de `npm ci --legacy-peer-deps`, pasaron `npm run typecheck` y `npm run build` con Node 22.22.3.
- No se ejecutaron pruebas ni se publicó el paquete. La inspección también encontró estilos locales que apuntan a internals del `BigsoSiteHeaderComponent`; se registran como siguiente brecha de ADR-0020. Los estilos locales del host que todavía ajustan internals del `BigsoSiteHeaderComponent` requieren migración a su variante en `/ui`. Las dos acciones destructivas IAM siguen esperando ADR-0022.

## Disclosure de paleta en la referencia — 2026-12-07

- Se añadió `BigsoDisclosureComponent` a `@bigso/ui` y se migró la paleta expandible de `design-system` del piloto. El componente mantiene `<details>/<summary>` nativos; aplica superficie, borde, tamaño táctil mínimo y foco con tokens. No reimplementa el teclado ni agrega ARIA redundante.
- Con Node 22.22.3 pasó el build del paquete; el tarball local se instaló en el piloto. El SRI calculado del artefacto coincide con el lockfile: `sha512-qx/QP4my2KhaZSBKd83csDhhVHsXSEw27Ouww5rCIQEtJLlC3JOq/9ZxM7x8aEmKClW1kvVvaPVrTAhNz2G8lw==`.
- Pasaron `npm run typecheck` y `npm run build` de producción del piloto con Node 22.22.3. La vista local reconoció el disclosure como botón expandible; Espacio lo abrió y cerró. En navegador se revisó el componente a 375×812 en tema oscuro y claro; el trigger recibió foco visible y la tabla abierta se ajustó al viewport sin desbordamiento horizontal visible. Para forzar claro se añadió temporalmente `class="light"` a `src/index.html`; luego se restauró byte por byte y quedó limpio en Git. No se ejecutó la suite de pruebas. Esta evidencia es visual/funcional y no sustituye medición de contraste ni la auditoría completa de accesibilidad.
- El `npm install` local reportó 11 vulnerabilidades en el árbol instalado (6 bajas, 3 moderadas y 2 altas); no se atribuyeron al nuevo componente ni se ejecutó `npm audit` para clasificarlas.
- No se publicó el paquete. La migración de enlaces y los dos controles destructivos permanecen pendientes; ADR-0021 y ADR-0022 no se modificaron.

## Migración de enlaces a Bigso UI — 2026-12-07

- Se ampliaron `BigsoLinkComponent` y su contrato para cubrir los enlaces textuales y atenuados, el skip link, los enlaces de recursos con aspecto de tarjeta y las descargas. Se migraron todos los enlaces de landing, acceso y referencia, preservando destinos, fragmentos, contenido y composición. El inventario estático ya no encuentra etiquetas `<a>` nativas en `mi-bigso-frontend/src/app`.
- La comprobación en navegador encontró que Angular Router cambiaba la URL al fragmento sin desplazar el contenido. Se habilitó `withInMemoryScrolling({ anchorScrolling: 'enabled' })` en el router del piloto; al activar el enlace “03 Tokens de color”, el navegador quedó en `/design-system#tokens` con el destino al inicio visible bajo la navegación fija.
- Con Node 22.22.3 pasaron `npm run typecheck` y `npm run build` de producción. El lockfile y el tarball local de `@bigso/ui@0.0.0-local` tienen el mismo SRI: `sha512-0Ew0+TAC/ApedaLLtC9Eh6JQQo/ybZdBguZbGoC3LOylkzJ6lA4b+cO+bLIHH+h563PQbcMlNBWLCfiZoMhr7Q==`. No se publicó.
- Solo permanecen dos botones destructivos nativos en IAM, sujetos a ADR-0022. ADR-0021 sobre tokens del sidebar también sigue pendiente. La conformidad visual/accesible integral de cada componente adoptado —incluidos ambos temas, teclado/foco, nombre accesible y área táctil aplicable— no se da por verificada en este corte.

## Alineación de tokens consumidos por Bigso UI — 2026-12-07

- La comparación del CSS de la biblioteca contra el artefacto exacto `@bigso/tokens` instalado en el piloto encontró usos de `--type-body-*`, `--type-caption-*` y `--easing-standard`, que no existen en el contrato generado. Se actualizaron esos consumidores a los tokens canónicos equivalentes `--text-body-*`, `--text-caption-*` y `--ease-in-out`. Los tokens compuestos de tipografía de botón/campo sí están aplanados y presentes en el paquete; no requirieron cambios.
- El sidebar conserva las referencias de color sin equivalencia canónica directa que ADR-0021 debe resolver; no se cambió su paleta ni su override local.
- Se corrigieron también los usos `--type-*` del CSS global del piloto a `--text-*`, preservando el alcance local de estilos de contenido y composición.
- Se reconstruyó `@bigso/ui@0.0.0-local` y se instaló mediante `npm ci --legacy-peer-deps`. El SRI del tarball, del lockfile y el paquete resuelto coinciden: `sha512-D2OT3/PrZmt7A12aqFQJpMudxlfEvfTr4sYdEbHv6lrJZdrl0++4KgsYYaQmSU62H+WqS7QAK9hoKASJGgL6aw==`. Se confirmó que el código instalado usa los tokens canónicos y ya no contiene esos nombres inválidos.
- Pasaron `npm run typecheck` y `npm run build` de producción con Node 22.22.3. Un primer intento de build tras la instalación limpia falló al resolver `caniuse-lite`; la siguiente ejecución con el mismo Node resolvió el módulo y pasó. No se ejecutaron pruebas ni se publicó el tarball.
- Se corrigió además la etiqueta editorial de `design-system` de versión 2.2 a 2.3 para que coincida con la fuente normativa y el encabezado de la página.

## Foco y nombres accesibles de navegación — 2026-12-07

- `BigsoSidebarComponent` ya informa el cierre por activación de enlace con `closeRequested(false)` y el cierre por Escape/backdrop con `true`. El host marca el primer caso y, al finalizar o saltar una navegación, lleva el foco al `h1` del contenido nuevo (o al contenedor si no hay encabezado); el cierre manual sigue devolviendo el foco al trigger. Se cubre también volver a activar la ruta actual.
- El botón `+N` de `BigsoProfileMenuComponent` ahora se anuncia como “Mostrar N aplicaciones adicionales” o “Ocultar aplicaciones adicionales”, expone `aria-expanded`/`aria-controls` y controla un grupo llamado “Otras aplicaciones”. Su `id` opcional permite que varias instancias creen identificadores distintos. Al cerrar por clic externo, el foco sigue el elemento clicado si es enfocable; si el foco estaba en contenido desmontado y el destino no es enfocable, vuelve al trigger.
- Pasaron build de la biblioteca, `npm ci --legacy-peer-deps`, typecheck y build de producción del piloto. El nuevo SRI exacto coincide entre tarball y lockfile: `sha512-D2OT3/PrZmt7A12aqFQJpMudxlfEvfTr4sYdEbHv6lrJZdrl0++4KgsYYaQmSU62H+WqS7QAK9hoKASJGgL6aw==`. La revisión de estos cambios fue estática; falta comprobar estas rutas de foco con teclado en navegador. No se ejecutaron pruebas ni se publicó.

## Estilos internos del header en Bigso UI — 2026-12-07

- Se trasladaron desde el CSS del piloto a `BigsoSiteHeaderComponent` los estilos internos de las variantes `landing` y `design-system`, incluidos breakpoints, compactación por scroll, menú móvil, foco y movimiento reducido.
- El CSS del producto ya no apunta a `.nav-pill`, `.brand-link`, `.desktop-nav`, `.mobile-nav` ni otros internals del header. `mi-bigso-frontend` conserva ubicación, ancho y márgenes del header como composición de página. La presentación del componente usa tokens semánticos del contrato.
- El consumidor reinstaló `@bigso/ui@0.0.0-local` desde tarball local; el SRI del artefacto coincide con `package-lock.json`: `sha512-X4hKtAtHYkArjF6EArfsFrSYFsBefHHkvwFog2WypAiOxdRH21z3UO/46NHpkCM/o+GDA3nW+MhoXKuesrZ7lA==`. Pasaron `npm run typecheck` y `npm run build` de producción con Node 22.22.3.
- No se completó una captura visual en este corte: el navegador no alcanzó el servidor local. Esto queda como pendiente, no como verificación aprobada. No se publicó ni deprecó el paquete.
- Sigue pendiente la revisión visual y de teclado del header tras el traslado, además de los gates ADR-0021 (tokens del sidebar) y ADR-0022 (contrato destructivo). La fase 7 continúa abierta.

## Limpieza de estilos de controles migrados — 2026-12-07

- La inspección de plantillas confirmó que los formularios usan `BigsoTextFieldComponent`, `BigsoSelectComponent` y `BigsoCheckboxComponent`; no existen en el markup actual clases locales `.tenant-picker` o `.field`.
- Se retiraron del CSS del host reglas heredadas para `.tenant-picker`, `.field`, `.control`, `.field-hint`, el checkbox interno y los focos genéricos que podían alcanzar los controles encapsulados en `@bigso/ui`. Se mantiene un foco explícito solo para los dos botones destructivos nativos aún bloqueados por ADR-0022.
- Con Node 22.22.3 pasaron `npm run typecheck` y `npm run build` de producción. La captura visual responsiva posterior a esta limpieza no se completó; el navegador no pudo alcanzar el servidor local.

## Aislamiento de estilos internos del header — 2026-12-07

- Una segunda inspección encontró reglas globales `.ds-header*`, `.ds-brand*` y `.ds-header-link*` que aún alcanzaban los internals de `BigsoSiteHeaderComponent` en la página de documentación. Se retiraron del CSS del piloto; se conservó `.ds-footer .ds-brand img`, que define el tamaño del logo dentro de la composición del footer.
- La búsqueda posterior no encuentra reglas globales del host para los internals del header. Con Node 22.22.3 pasaron `npm run typecheck` y `npm run build` de producción.
- El servidor local en `127.0.0.1:4327` entregó la landing y el árbol de accesibilidad incluyó la navegación y acción del header. Esta comprobación confirma que la página carga; no sustituye una inspección de layout visual, móvil, scroll, teclado o modo oscuro.
- No se modificó el CSS del paquete de UI ni el artefacto local instalado en esta iteración. La verificación visual completa del header sigue pendiente. No se publicó ni deprecó ningún paquete.

## Migración de superficies y marcas repetidas — 2026-12-07

- La auditoría estática delegada encontró una card local en acceso/error de autenticación, motivos repetidos para iconos de métricas/módulos y padding local que sobrescribía `BigsoCard`. Las tablas/listas semánticas, el contenido editorial, la composición de grillas y la ilustración estática del landing quedaron clasificados como contenido/composición del producto.
- `BigsoCardComponent` aplica ahora la definición canónica `card-default`: superficie, borde, radio, elevación y padding de 24 px desde tokens. Se sustituyó la card visual de acceso y del error de lanzamiento; el host conserva ancho y composición tipográfica. Se quitó el padding local de las tarjetas de métricas.
- Se incorporó `BigsoIconTileComponent` a `@bigso/ui` para iconos e iniciales decorativas en métricas y módulos. Sus tamaños son 40 y 44 px; usa color/superficie de tokens compatibles con ambos temas y oculta su contenido al árbol accesible. El piloto ya no define `.metric-icon` ni un estilo genérico `.product-mark` para esos iconos. Las marcas dentro de la landing (logotipos y motivos decorativos sin interacción) siguen como composición editorial única; la superficie de sus tarjetas reales usa `BigsoCard`.
- El tarball local actualizado usa SRI `sha512-V3u/AHpHkroWLwFcH+zPntfbZsId2a0rWUajBsS5o5lMSJL7MtM7/xxBOkjWmQSgptfomydV2SumuqRVnLL3SQ==`; coincide con el lockfile del piloto. Pasaron el build de `@bigso/ui`, `npm ci --legacy-peer-deps`, `npm run typecheck` y `npm run build` del consumidor con Node 22.22.3. La instalación reportó 11 vulnerabilidades (6 bajas, 3 moderadas, 2 altas); no se clasificaron en esta iteración.
- En navegador, `BigsoCard` se observó en acceso en claro (1280×900) y oscuro (vista móvil); ambos conservaron padding 24 px, borde de 1 px y radio 8 px. `BigsoIconTile` se observó en la referencia del sistema en 1280×900 y 375×812, claro y oscuro: midió 40/44 px, tomó superficie/color de los tokens del tema y expuso `aria-hidden="true"`. No se midió contraste WCAG ni se comprobó el dashboard autenticado; el ejemplo visible en documentación cubre el mismo componente sin sesión.
- En navegador, el header actualizado se observó en landing y referencia: a 1280×900 la marca y el CTA conservaron sus dimensiones; al desplazar la landing, el header compacto midió 900 px de ancho. En móvil a 375×812, marca, CTA y activador de menú quedaron dentro del viewport, sin desbordamiento horizontal; el vidrio calculó blur de 24 px y saturación de 155 %. La clase `dark` conservó tokens de tema. Esto verifica presentación en esos tamaños, no revisión completa de teclado, contraste WCAG ni todos los estados interactivos del header.
- El CSS del header reside en `@bigso/ui`; el host conserva ubicación y ancho de composición. El tarball local observado en el consumidor usa SRI `sha512-V3u/AHpHkroWLwFcH+zPntfbZsId2a0rWUajBsS5o5lMSJL7MtM7/xxBOkjWmQSgptfomydV2SumuqRVnLL3SQ==`, coincidente con el lockfile. Pasaron build de UI, `npm ci --legacy-peer-deps`, typecheck y build de producción del piloto con Node 22.22.3. La instalación reportó 11 vulnerabilidades (6 bajas, 3 moderadas y 2 altas), que no se clasificaron en esta iteración.
- La primera captura de navegador tras la limpieza encontró la página sin estilos porque la transformación también había eliminado los `@import` de Tailwind, Spartan y tokens. Se restauraron las siete líneas de importación; el build volvió a pasar y el navegador confirmó `--color-ink` y los estilos de `BigsoCard` aplicados. La captura final es posterior a esa restauración.
- Los dos botones destructivos IAM siguen nativos mientras ADR-0022 está propuesto; el override de color del sidebar sigue mientras ADR-0021 está propuesto. La inspección visual y accesible completa del resto de componentes permanece pendiente. No se publicó ni deprecó nada.

## Reconciliación del catálogo y verificación de regresión — 2026-12-07

- Queda explícito el límite operativo de ADR-0020: el piloto conserva páginas y composiciones de producto (estructura semántica, orden, grillas, responsive y contenido propio); controles, superficies, navegación y patrones visuales interactivos deben consumirse desde `@bigso/ui`. Las ilustraciones editoriales estáticas y únicas pueden permanecer en el host si no representan controles ni sustituyen componentes.
- La auditoría del código identificó dos botones destructivos nativos en IAM; no identificó otros botones, enlaces, campos o selectores nativos en el código funcional. La navegación tipográfica del mock de la landing es parte de una ilustración estática, no una interacción. Las dos acciones destructivas siguen pendientes de ADR-0022.
- Se corrigió el ejemplo de tokens de la referencia, que contenía alias antiguos y `--duration-fast: 150ms`. Ahora muestra 33 propiedades canónicas y coincide nombre/valor con `brand/theme.css` y el CSS generado del piloto; la duración rápida es 75 ms conforme a ADR-0012.
- En navegador, a 1440×900, se revisaron el bloque de tokens y `BigsoCheckboxComponent` en tema claro y oscuro, con movimiento reducido. No hubo desbordamiento horizontal; la casilla mixta anuncia `aria-checked="mixed"`, asocia su ayuda y conserva etiqueta de al menos 44 px.
- La suite E2E de `design-system.spec.ts` pasó 7/7. También pasó `npm run check` con Node 22.22.3: BES-015, lint, typecheck, 6 pruebas unitarias y build de producción. La suite E2E requirió permiso para enlazar el servidor local en `127.0.0.1:4300`.
- En esta revisión independiente del paquete actual, `@bigso/ui` pasó su suite: 12/12 pruebas unitarias; el build Angular también pasó con Node 22.22.3. ng-packagr emitió dos avisos de condiciones `exports` duplicadas que sobrescribe al generar el manifiesto; el tarball se construyó, pero conviene corregir esos avisos antes de preparar el candidato de release.
- Estas verificaciones no cierran la revisión visual/accesible integral de cada componente y estado. No se probaron APIs reales/SSO ni se publicó el paquete. El preview mostró un 404 de `/env.js`, irrelevante para la ruta pública de referencia; por ello no se considera evidencia de autenticación.

## Ajustes de accesibilidad del paquete UI — 2026-12-07

- La inspección del `BigsoSiteHeaderComponent` en viewport móvil/táctil encontró que el enlace de marca medía menos de 44 px de alto. Se ajustó en `@bigso/ui` a un área de 44 px y se quitaron restricciones físicas del breakpoint móvil que interferían con el ancho disponible. La medición del navegador quedó en 160.73 × 44 px a 375 × 812, sin desbordamiento.
- Se corrigió el color de foco de tema oscuro de `BigsoLinkComponent`, `BigsoProductLinkComponent`, `BigsoDisclosureComponent` y `BigsoSiteHeaderComponent` para usar el token `--color-brand` del tema oscuro. En el navegador, header, CTA y disclosure calcularon `rgb(129, 140, 248)`, coincidente con el token oscuro.
- `BigsoButtonComponent` ahora usa la sombra primaria definida, escala a `.98` al presionar, opacidad `.5` al estar deshabilitado y `.8` durante carga, con movimiento reducido respetado por las transiciones existentes.
- `@bigso/ui` pasó 12/12 pruebas unitarias y `npm run build`. El tarball local resultante tiene SRI `sha512-CSrmECxCuLFRiKmdK9nLxrnbsSvow92aNQC1kHo9WV/0uY16oxQr1CtFcz825/vEn44d+cR39gfloLEneDnVKA==` y fue instalado en el piloto; allí `npm run check` pasó BES-015, lint, typecheck, 6 pruebas unitarias y build de producción. El build de UI conserva dos avisos de condiciones `exports` duplicadas que ng-packagr sobrescribe.
- Se añadió una regresión E2E para área táctil y foco oscuro del enlace de producto. El enlace sí se renderiza en `/portal/products`, pero la prueba no logró demostrar que el navegador lo alcanzara por Tab; la regresión se considera **pendiente de corregir**, no aprobada. La suite portal combinada también tuvo dos timeouts al ejecutarse en paralelo, por lo que no se usa ese resultado para afirmar regresión funcional. No se volvió a ejecutar la suite en esta revisión.
- Estas correcciones no resuelven los gates de ADR-0021/0022 ni sustituyen la revisión integral de todos los componentes y estados. No se publicó ningún paquete.

## Corrección de navegación externa en BigsoProductLink — 2026-12-07

- La nueva regresión E2E mostró que `BigsoProductLink` presentaba el producto, pero el `<a>` no tenía `href` y no ingresaba al orden de teclado. La causa fue aplicar `RouterLink` también a destinos externos: Angular quitaba el `href` nativo cuando la ruta SPA era nula.
- Se separó el renderizado interno (usa `RouterLink`) del externo (usa enlace HTML con `href`, `target` y `rel`). Se añadieron tres pruebas unitarias de clasificación de destinos. La suite de UI pasó 15/15 pruebas y el build Angular completó; se mantienen los dos avisos de `exports` de ng-packagr.
- El tarball local `@bigso/ui@0.0.0-local` se instaló en `mi-bigso-frontend`; su SRI `sha512-3q9hYI5Xy1Qwjxn4SUp0fCSRHdZWTWlyAW5sqKEpMa/ymQTgavAaKkRW7OKaO6DuAOmKkoQWwFOKA8UF6bWzbw==` coincide con `package-lock.json`.
- En Playwright, la regresión de `BigsoProductLink` pasó: ancho y alto táctiles aplicables, acceso por Tab, `:focus-visible` y color oscuro igual a `--color-brand`. La suite serial del portal pasó 5/5. Para recuperarla se corrigió un selector E2E preexistente que esperaba `role=option`, aunque el menú ofrece un botón nativo para cada tenant.
- Con ese artefacto instalado, `npm run check` del piloto pasó BES-015, lint, typecheck, 6 pruebas unitarias y build de producción. La instalación local reportó 11 vulnerabilidades (6 bajas, 3 moderadas y 2 altas); no se clasificaron aquí. No se publicó el paquete.

## Corrección de href de BigsoLink y descargas — 2026-12-07

- Una aserción más estricta para los enlaces de descarga reveló el mismo conflicto en `BigsoLinkComponent`: `RouterLink` retiraba el `href` nativo aunque la navegación Angular interna pasara las pruebas. Se retiró la directiva del ancla; los href permanecen nativos y los clics simples a rutas internas se envían al Router. Los clics modificados, destinos externos y descargas conservan navegación nativa; las descargas quedan excluidas del manejo SPA.
- El E2E de referencias ahora exige un `href` real antes de comprobar cada archivo. La primera repetición detectó que Angular no servía `assets/design-system/tokens.css` porque `angular.json` lo excluía de los assets. Se quitó esa exclusión y `npm run design-system:tokens -- --check` confirmó que el CSS publicado coincide con el generador.
- `@bigso/ui` volvió a pasar 15/15 pruebas unitarias y build; el nuevo tarball local tiene SRI `sha512-lqtfUGvDy4uPEHGhBQUarljr4WEvYKGsYwTBxIBpk0E7aA9KozO3nKMPbT/WU2bWln1SYloJ1ltDn5mUZSMJwg==`, igual al `package-lock.json` del piloto. `npm ci --legacy-peer-deps` reinstaló el piloto desde ese lockfile y `npm run check` pasó BES-015, lint, typecheck, 6 pruebas unitarias y build de producción.
- Tras esa instalación limpia, las suites E2E `design-system.spec.ts` y `portal.spec.ts` pasaron 13/13 en serie, incluidos navegación interna, foco oscuro, enlace de producto por teclado y descarga efectiva de todos los documentos. La instalación reportó 11 vulnerabilidades (6 bajas, 3 moderadas y 2 altas), no clasificadas. No se publicó el paquete.
- Se revisaron los dos avisos de `exports` de ng-packagr: sobrescribe ese mapa al generar `dist/package.json`; el manifiesto raíz que semantic-release publica conserva sus rutas `dist/...`. La instalación limpia desde el tarball raíz, el build del consumidor y las pruebas E2E confirmaron que las rutas de entrada publicadas resuelven. Se conserva el mapa de exportaciones y el aviso como diagnóstico del manifiesto generado, sin cambio de API para silenciarlo.


## Auditoría de dependencias del consumidor y la biblioteca — 2026-12-07

- npm audit del árbol de @bigso/ui-angular registró 57 vulnerabilidades de desarrollo/build: 32 moderadas, 21 altas y 4 críticas. npm audit --omit=dev registró cero. Los hallazgos directos incluyen Vitest 2.1.9 (crítico; arreglo sugerido 5.1.2, cambio major) y @semantic-release/npm (alto; sugerido 13.2.0, cambio major); semantic-release tiene además un hallazgo moderado que requiere revisar compatibilidad de versiones.
- npm audit del lockfile de mi-bigso-frontend registró 11 vulnerabilidades de desarrollo: 6 bajas, 3 moderadas y 2 altas. npm audit --omit=dev registró cero. El hallazgo alto directo es @spartan-ng/cli@1.10.0, por ts-morph y zod; el registro no ofrece arreglo. La CLI forma parte del baseline aceptado y de components.json, aunque hoy no la invocan scripts del piloto. Se mantiene sin cambio a la espera de la disposición ejecutiva de riesgo o una propuesta de retiro.
- Ninguna dependencia fue actualizada ni se aceptó excepción. El checklist de candidato de release permanece incompleto hasta revisar versiones major, compatibilidad de herramientas y el hallazgo de Spartan CLI; no bloquea la adopción local ya probada y no se publicó el paquete.

## Rebuild local de Bigso UI y sincronización del piloto — 2026-12-07

- Después de alinear los fallbacks de duración, `@bigso/ui` pasó 15/15 pruebas unitarias y `npm run build` con Node 22.22.3. El build informa dos avisos de ng-packagr para `exports`, ya documentados; no bloquean el build local.
- Se volvió a generar el tarball local `@bigso/ui@0.0.0-local`: `sha512-Ae16immsjcNgCptyskYxOnpCfUj7Sm9/PiK7Y0/nTbcqY7DnilIZWcYTfbU0pRaFv0dzJHWkfPL+PGrU2WjPgQ==`. Se actualizó la SRI del paquete en el lockfile del piloto y se verificó igualdad exacta con el archivo. Los hashes del bundle FESM y de las declaraciones instaladas coinciden con el tarball.
- El typecheck del piloto pasó con Node 22.22.3. El preview oscuro se recargó después de sincronizar la dependencia y continúa renderizando. No se ejecutó el build del piloto para no competir con los servidores de preview activos. No se publicó.

## Correcciones de nombre accesible y tamaño de Bigso UI — 2026-12-07

- `BigsoSiteHeaderComponent` ahora mantiene el texto visible «Menú» dentro del nombre accesible del resumen móvil en los estados cerrado (`Menú, abrir navegación`) y abierto (`Menú, cerrar navegación`). Se añadió una regresión unitaria para la función de nombre y una E2E de consumidor para comprobar el nombre calculado por el DOM en ambos estados.
- `BigsoIconTileComponent` refleja el input `size` como atributo del host; así el CSS puede aplicar 40 × 40 px para `small` y 44 × 44 px para `medium`, incluso con binding dinámico. La prueba unitaria cubre los valores de entrada; no se midió el tamaño dinámico en navegador.
- Con Node 22.22.3, `@bigso/ui` pasó 18/18 pruebas unitarias y `npm run build`. Siguen apareciendo los dos avisos conocidos de condiciones `exports` de ng-packagr.
- El tarball local `@bigso/ui@0.0.0-local` tiene SRI `sha512-NP1FOmS4/jPdnvP5b0TcDUPfsIeoOb9/cNdY+7iW8W6fcYUf3eTPywi9A6qMceYNBnKUMBiveAehtxlUi+x1hg==`. Se actualizó la integridad de `package-lock.json`; el hash del FESM instalado coincide con el generado. Como npm conservó el paquete instalado al tener la misma versión `0.0.0-local`, se sincronizó `node_modules/@bigso/ui` desde el tarball verificado.
- En el piloto pasaron `npm run typecheck`, `npm run build` de producción y la E2E focalizada del header (1/1), que comprobó su nombre accesible en ambos estados. La suite completa de `design-system.spec.ts` pasó 8/8 en un worker; la suite E2E del portal no se volvió a ejecutar con este artefacto. No se publicó el paquete.


## Pruebas de navegación de BigsoLink — 2026-12-07

- Se extrajo la decisión de interceptar clics a rutas SPA en `isInternalBigsoLink` y `shouldHandleBigsoLinkClick`; el componente usa esas funciones para conservar la navegación nativa en enlaces externos, `target`, descargas, clics modificados, no principales o cancelados previamente. Se añadieron ocho casos unitarios; no cambia la API pública.
- `@bigso/ui` pasó 26/26 pruebas unitarias y build con Node 22.22.3; se mantienen los dos avisos conocidos de condiciones `exports` de ng-packagr.
- El tarball local tiene SRI `sha512-snuc744WnzC2I65f4azLH5IiCPSzEdpfPbqK9ksNt+EvC81vRfl4NxRiFMq7IyBPQ/Ziey32nzbveOquhLR+pg==`. La integridad del lockfile y el hash del FESM instalado coinciden con el tarball.
- El check completo del piloto pasó BES-015, lint, typecheck, 6 pruebas unitarias y build de producción. `design-system.spec.ts` pasó 8/8 en serie con este artefacto, incluidas navegación interna, href/descargas y el nombre accesible del header en ambos estados. No se repitió la suite del portal ni se publicó el paquete.

## Revisión visual adicional del preview — 2026-12-07

- Se inspeccionaron capturas a 375 × 812 de dashboard en tema claro y de productos, equipo, roles y cuenta en tema oscuro con `prefers-reduced-motion: reduce`. Header, navegación móvil, `BigsoPanel`, `BigsoCard`, `BigsoIconTile`, `BigsoProductLink`, `BigsoNotice`, `BigsoTextField`, `BigsoSelect` y `BigsoButton` se renderizaron en estas rutas.
- El preview admite el tenant ficticio, pero las llamadas reales locales a miembros, roles y cuenta fallan; `Notice` comunica los errores y el formulario permanece disponible. Las listas/estados de esos recursos no pudieron revisarse con datos visuales en estas capturas. Los fixtures E2E sí cubren algunos de esos componentes, sin reemplazar la revisión visual con datos realistas.
- Lighthouse en la sesión antigua del puerto `4201` reportó el nombre anterior del menú de perfil y texto blanco de botón sobre brand oscuro. El SHA-512 del FESM construido desde `@bigso/ui` coincide con el instalado en el piloto, y el código actual incorpora las iniciales en ese nombre y consume `colors_dark.surface` como foreground primario. La sesión `4201` conserva un bundle anterior; su resultado Lighthouse no representa el artefacto fuente/instalado actual.
- Independientemente del preview viejo, el YAML canónico fija blanco como texto del botón primario en ambos temas. Esa pareja da 2,99:1 con brand oscuro y 1,99:1 con hover; ADR-0024 propone un token explícito de foreground por tema y queda pendiente de decisión ejecutiva.

- Revisión adicional del bundle vigente en servidor aislado `4331`: compiló con Node 22.22.3; la sesión no tenía acceso al portal autenticado. Lighthouse en `/sign-in` dark/móvil no reportó fallo en `BigsoButton` y solo encontró bajo contraste en el lockup de marca local del formulario. Se detuvo el servidor temporal tras la revisión.

## Regresión de Select e iconos del piloto — 2026-12-07

- La revisión visual del equipo encontró que dos miembros con roles distintos aparecían ambos con el primer rol de la lista. `BigsoSelectComponent` aplicaba el valor del control antes de renderizar sus opciones. Se eliminó esa asignación prematura y cada opción declara su selección según el valor actual; el placeholder queda seleccionado cuando el valor está vacío.
- Se añadió una regresión E2E al piloto con dos miembros y roles distintos. Ambos selectores reflejan sus identificadores correctos tras renderizar. La prueba pasó con Node 22.22.3, Angular 22.3.0 y el tarball local reconstruido de `@bigso/ui`.
- Los iconos SVG de las tres métricas del dashboard no declaraban trazo; heredaban el relleno negro predeterminado y se perdían sobre el tema oscuro. La composición del piloto ahora declara `fill="none"` y `stroke="currentColor"`. Una regresión E2E verifica en oscuro que los tres trazos igualen el color de `BigsoIconTile`; pasó en el piloto.
- `@bigso/ui` pasó 34/34 pruebas unitarias y build; el piloto pasó las dos regresiones E2E focalizadas y build de producción con Angular 22.3.0. La reinstalación estándar encontró inicialmente un `node_modules` con Angular 22.3.2; se fijó localmente Angular 22.3.0 sin editar manifiestos ni lockfile antes de la ejecución final. `npm ci` no pudo reconstruir el árbol porque el lockfile está desincronizado del manifiesto.
- Se corrigió la lista `files` del paquete para excluir el tarball local al empaquetar; `npm pack --dry-run` confirmó que el artefacto no queda anidado. El tarball final tiene SRI `sha512-KNme9UuV1VWbI0fMHPbAmc1VBMqRGt1Vn64ZaUjKuvPRun86p9tI28vp2ux3XLvNUhXk+uZs3EQD9U3WpFYXtQ==`, y el lockfile del piloto registra esa misma integridad.
- Estas correcciones no cierran la revisión visual/accesible integral. La fase 7 sigue abierta; los botones destructivos locales siguen sujetos a la decisión de ADR-0022 y no se publicó ningún paquete.


## Campos del perfil en móvil — 2026-12-07

- Un E2E con perfil API que devuelve varios campos `null` encontró que el wrapper Angular recibía `[placeholder]="null"` y `[autocomplete]="null"` como cadenas literales. `BigsoTextField` cambió a bindings de atributo, que omiten esos atributos cuando faltan. El E2E ahora comprueba los valores vacíos, ausencia de los literales `null` y tamaño mínimo en puntero táctil.
- `BigsoTextField` aplica al puntero táctil `font-size: max(1rem, token)`. El E2E móvil pasó; en una captura dark de 375 × 812, los diez campos midieron 16 px de texto y 46 px de alto. `document.documentElement.scrollWidth` fue 375 px, igual al viewport; los campos opcionales quedaron vacíos. Captura: `/private/tmp/bigso-account-mobile-dark.png`.
- `@bigso/ui` pasó 37/37 pruebas unitarias y build. El piloto pasó 3/3 regresiones E2E focalizadas (roles, iconos dark y cuenta móvil), la suite E2E completa 22/22 en serie y build de producción con Node 22.22.3 / Angular 22.3.0. El tarball limpio tiene SRI `sha512-5qrM3gPYbsAsidWWj3gcgMMjc2/DIerDQ2bpj/ucfuayWUquWe9eWXqmQXi1VgqxU4oa9cfErxQDmnqyEUs0cQ==`; el lockfile registra la misma integridad. El empaquetado excluye el tarball local anidado.


## Implementación de ADR-0021–0025 y lockfile — 2026-12-09

- Carlos Montes aceptó ADR-0021 a ADR-0025. Se registraron fecha y decisión ejecutiva en cada ADR.
- El contrato de `brand` ahora define tokens dedicados para sidebar y CTA, `brand-action-foreground` por tema, foreground/background destructivos con los roles de error existentes y el mínimo de 16 px bajo `pointer: coarse`. Se regeneraron `theme.css`, baseline, `tokens.css` del sistema y tokens del piloto. El validador de tokens del piloto pasó.
- `BigsoSidebarComponent` consume los tokens `sidebar-*`; se eliminó el override cromático local del host. `BigsoButtonComponent` incorpora `destructive` y usa `brand-action-foreground`. Se migraron `Retirar` y `Eliminar`. Se añadió `BigsoMarketingCtaSurfaceComponent`; el piloto conserva el copy, `BigsoLink`, logo y formas.
- `@bigso/ui`: 37/37 pruebas unitarias y build correctos. `mi-bigso-frontend`: build de producción correcto con Angular 22.3.0. La instalación limpia `npm ci --legacy-peer-deps` pasó usando Node 22.22.3.
- El lockfile registra los tarballs locales actuales: `@bigso/ui` SRI `sha512-8bWK861pn7r29DB5nKL/xth+tnlzWnEWpcoYfeQhP1UbBpRwcWe7JaAaEqkJP+Q5lKdlG9XbsEVWVxj1slNI3A==`; `@bigso/tokens` SRI `sha512-V1z/LZ2Tbf6vVr05mMVdYhNyehsiLMi6+9T9Q12knoWXkAk3L3hJ5Ry4ETGx2BPSA88sWVZU61ahmjE61sf9OQ==`.
- La verificación automatizada confirma contrato, build e instalación reproducible; falta la revisión visual/accesible integral de componentes/estados y comprobar el gradiente CTA en navegador. No se publicó ningún paquete.
