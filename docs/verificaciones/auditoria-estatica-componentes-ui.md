# Auditoría estática de componentes de Bigso UI

**Fecha de auditoría original:** 2026-12-07  
**Alcance original:** 17 componentes exportados por `@bigso/ui`. El catálogo vigente contiene 19; los hallazgos originales y sus fechas se conservan como historial.  
**Método:** revisión independiente de implementación, CSS, pruebas existentes y evidencia del piloto; no se ejecutaron pruebas en esta auditoría.

Esta matriz registra señales en código y evidencia existente. No certifica contraste calculado en runtime ni el conjunto de combinaciones visuales, temas, estados, tamaños y tecnologías de asistencia.

| Componente | Contrato observado en código | Evidencia automatizada o de consumidor | Pendiente para certificar |
|---|---|---|---|
| `BigsoButton` | Botón nativo, `type`, disabled/loading con `aria-busy`, foco visible, mínimo 44 px y movimiento reducido. Variantes existentes usan tokens. | Dos pruebas unitarias revisan propiedades de clase; no renderizan el DOM. | El contrato del primario oscuro con texto blanco da 2,99:1 y hover 1,99:1; la implementación vigente usa surface oscuro y Lighthouse del nuevo preview no marcó el botón. ADR-0024 alinea el contrato con un token semántico explícito. La variante destructiva espera ADR-0022. |
| `BigsoTextField` | Label asociado; ayuda/error en `aria-describedby`; `aria-invalid`; mínimo 44 px; tokens de estado y foco oscuro. | Pruebas de asociación calculada y emisión; sin cobertura integral de DOM/temas. | Inspeccionar DOM, teclado, todos los estados y contraste claro/oscuro. |
| `BigsoSelect` | Label asociado, opciones disabled, placeholder, ayuda/error, `aria-invalid`, mínimo 44 px y tokens de foco oscuro. | Pruebas de emisión/opciones; no todos los estados visuales ni interacción DOM. | Inspección por teclado, renderizado y temas. |
| `BigsoCheckbox` | Label envuelve input; estados mixto/error/disabled, ayuda, `aria-invalid`, alto contraste y objetivo de 44 px. | Pruebas de lógica/asociaciones y evidencia E2E parcial del piloto. | Renderizado y contraste de todos los estados en ambos temas. |
| `BigsoLink` | Ancla con `href`, descarga, navegación SPA interna, `rel` seguro, foco visible, mínimo 44 px (72 px en recursos) y movimiento reducido. | Ocho pruebas unitarias de política de clic/ruta y E2E de navegación/descarga. | DOM de href y variantes/contraste integrales. |
| `BigsoProductLink` | Nombre/descripción accesibles; logo decorativo; `RouterLink` interno y `href` externo; mínimo 72 px, foco oscuro y movimiento reducido. | Tres pruebas de clasificación de rutas y E2E parcial de foco/área táctil. | Otras combinaciones de destinos y estados. |
| `BigsoDisclosure` | `<details>/<summary>` nativos; resumen requerido, foco visible y objetivo de 44 px. | Apertura/cierre con teclado revisados en el piloto; sin prueba unitaria propia visible. | Contraste y estados visuales en ambos temas. |
| `BigsoSidebar` | Navegación etiquetada, estado activo, Escape, foco inicial/ciclo de Tab en drawer; enlaces de 44 px y movimiento reducido. | E2E parcial de drawer/foco en el piloto. | Colores y tokens faltantes sujetos a ADR-0021; inspección completa de estados. Sus fallbacks de duración ya son 75 ms. |
| `BigsoSiteHeader` | Navegación etiquetada, disclosure móvil nativo, áreas de 44 px, foco y movimiento reducido. El nombre accesible del trigger móvil conserva «Menú». | Prueba unitaria del nombre en ambos estados y E2E de consumidor; inspección visual parcial. | Teclado/foco y variantes visuales restantes. Sus fallbacks de duración ya son 75 ms. |
| `BigsoProfileMenu` | Trigger con `aria-haspopup`/`aria-expanded`, diálogo no modal etiquetado, Escape/cierre exterior, busy y acciones bloqueadas; controles de 44 px y movimiento reducido. El nombre accesible incluye nombre e iniciales visibles. | Seis pruebas unitarias de eventos/estado/nombre; E2E verifica que el rol/nombre accesible incluya las iniciales visibles y que el trigger las muestre. | Cobertura completa del recorrido de foco y estados/temas. |
| `BigsoBadge` | Colores de superficie/texto mediante tokens. | Sin prueba propia visible. | Verificar legibilidad/contraste en contexto y tamaños previstos. |
| `BigsoPanel` | Borde, superficie, sombra y texto con tokens adaptables a tema. | Sin prueba propia visible. | Inspección en contexto, ambos temas y layouts. |
| `BigsoCard` | Padding, borde, radio, superficie y texto con tokens. | Inspección visual parcial del piloto. | Estados, temas y composiciones restantes. |
| `BigsoIconTile` | Dimensiones y colores semánticos con tokens; el input `size` se refleja en el atributo del host que consume el selector CSS. | Prueba unitaria de inputs admitidos e inspección visual parcial del piloto. | Verificar tamaño dinámico renderizado, usos informativos/decorativos y ambos temas. |
| `BigsoEmptyState` | Superficie, borde y texto con tokens; padding adaptable en móvil. | Sin prueba propia visible. | Revisar estados/contexto, móvil y ambos temas. |
| `BigsoStatus` | Variantes success/warning/error con pares semánticos de tokens. | Sin prueba propia visible. | Contraste y significado perceptible en contexto. |
| `BigsoNotice` | Fondo, texto y borde semánticos para estados. | Sin prueba propia visible. | Revisar variantes, anuncios y contraste en ambos temas. |

## Resultado transversal

- **Tokens y temas:** 16 de 17 componentes usan tokens presentes en el CSS generado, con valores de tema claro y oscuro. `BigsoSidebar` conserva colores literales y referencias a `--color-ink-inverse` / `--color-body-muted-inverse`, ausentes del contrato; ADR-0021 define el gate para resolverlo.
- **Movimiento:** las transiciones/animaciones revisadas incluyen `prefers-reduced-motion` en los componentes pertinentes. Esto no sustituye la comprobación en navegador.
- **Duración:** los tres fallbacks del header y los dos del sidebar se alinearon a `--duration-fast, 75ms`, según ADR-0012. No se ejecutaron pruebas para estos cambios.
- **Acciones destructivas (hallazgo de la auditoría original):** las dos acciones locales migraron después a BigsoButton con variante destructiva tras la aceptación de ADR-0022.
- **Cierre:** la evidencia actual es parcial. Falta verificar por componente y estado teclado/foco, semántica/nombres, contraste WCAG, temas, movimiento reducido, área táctil y tamaños móvil/escritorio. La fase 7 permanece abierta.

## Verificación de paquete y consumidor — 2026-12-07

- Con Node 22.22.3, `@bigso/ui` pasó 15/15 pruebas unitarias en cuatro archivos y `npm run build`. La suite cubre botón (2), controles de formulario (5), enlaces de producto (3) y menú de perfil (5); las once piezas sin suites propias siguen sin esa evidencia. El build conserva dos avisos de ng-packagr sobre las condiciones `exports` del manifiesto generado.
- Se generó un tarball local `@bigso/ui@0.0.0-local`, SRI `sha512-Ae16immsjcNgCptyskYxOnpCfUj7Sm9/PiK7Y0/nTbcqY7DnilIZWcYTfbU0pRaFv0dzJHWkfPL+PGrU2WjPgQ==`. El `package-lock.json` del piloto coincide con ese SRI; los hashes de su bundle FESM y declaraciones TypeScript instalados coinciden con los del tarball.
- El typecheck del piloto pasó con Node 22.22.3. El preview oscuro se recargó después de actualizar el paquete y volvió a renderizar. No se ejecutó build del piloto para evitar competir con los servidores de preview activos; no se publicó el paquete.

## Hallazgo de nombre accesible y corrección — 2026-12-07

- Lighthouse sobre las rutas de preview señaló que el `aria-label` del activador de perfil omitía las iniciales visibles. `BigsoProfileMenuComponent` ahora genera un nombre que incluye acción, nombre e iniciales; se añadieron pruebas de estados abierto/cerrado.
- La suite de `@bigso/ui` pasó 16/16 y el build pasó con Node 22.22.3. El tarball local actualizado tiene SRI `sha512-xyTOriEdl7f3egqQ5mYm1+mycnpDCcuMtyLR9cne3rN4+NQo6IGh9s68bJp1nHl0mDHGqFkvBwN73xRo2AtS2w==`; coincide con `package-lock.json` y los bundles instalados en el piloto.
- Pasaron el typecheck y build de producción del piloto, además de los seis E2E de `portal.spec.ts`, incluida una aserción del nombre accesible `Abrir menú de perfil de Ada Admin, AA` y del texto visible `AA`.
- La auditoría Lighthouse repetida en `127.0.0.1:4201` sigue cargando el bundle antiguo `main-LNH2RBC5.js` desde una copia temporal; no acredita el estado actualizado. El test E2E usa una instancia nueva y fixtures. Falta volver a ejecutar Lighthouse en un preview reconstruido. No se publicó el paquete.


## Correcciones adicionales de contrato — 2026-12-07

- La revisión delegada encontró que el resumen móvil del header anunciaba «Abrir/Cerrar navegación» mientras el texto visible decía «Menú». La etiqueta ahora conserva ese texto en ambos estados; se añadieron pruebas unitarias para la etiqueta y E2E del piloto para el nombre calculado por el DOM.
- `BigsoIconTileComponent` ahora refleja el input `size` en el atributo del host que selecciona los tamaños CSS. La prueba unitaria valida los valores small/medium; la dimensión dinámica renderizada aún no se midió en navegador.
- Con Node 22.22.3, `@bigso/ui` pasó 18/18 pruebas unitarias y build. El piloto pasó lint, typecheck y build; `design-system.spec.ts` pasó 8/8 en serie. El tarball local vigente tiene SRI `sha512-NP1FOmS4/jPdnvP5b0TcDUPfsIeoOb9/cNdY+7iW8W6fcYUf3eTPywi9A6qMceYNBnKUMBiveAehtxlUi+x1hg==`, coincidente con el FESM instalado y la integridad del lockfile.
- No se ejecutó una auditoría Lighthouse con un preview reconstruido ni la suite E2E completa del portal con este artefacto.


## Política de navegación de BigsoLink — 2026-12-07

- `BigsoLinkComponent` delega en helpers probados la clasificación de rutas internas y la decisión de interceptar únicamente clics primarios sin modificadores ni cancelación previa. Se añadieron ocho casos unitarios sin introducir dependencias de test DOM.
- Con Node 22.22.3, `@bigso/ui` pasó 26/26 pruebas unitarias y build. El tarball local tiene SRI `sha512-snuc744WnzC2I65f4azLH5IiCPSzEdpfPbqK9ksNt+EvC81vRfl4NxRiFMq7IyBPQ/Ziey32nzbveOquhLR+pg==`; coincide con el lockfile del piloto y el hash de su FESM instalado.
- El consumidor pasó `npm run check` (BES-015, lint, typecheck, 6 unitarias, build) y la suite E2E serial de referencia pasó 8/8. No se repitió portal E2E, no se probó SSO/API real y no se publicó.


## Cobertura de contratos fuente — 2026-12-07

- Se añadieron ocho pruebas fuente-contractuales para los ocho componentes que no tenían specs propios visibles. Revisan tokens semánticos, roles/live regions, markup nativo de Disclosure, tamaño de su trigger, foco visible, teclado y movimiento reducido del Sidebar. No montan componentes en DOM ni prueban estados visuales calculados.
- `@bigso/ui` pasó **33/33 pruebas unitarias**. En conjunto, los 17 componentes del catálogo tienen ahora alguna cobertura unitaria; la cobertura fuente-contractual nueva es de alcance estático y no sustituye pruebas de interacción/renderizado ni revisión visual por tema/estado.
- El piloto pasó las suites seriales de referencia y portal **19/19** con Node 22.22.3. En la fecha de esta auditoría, esos cambios esperaban decisión. El addendum posterior registra su implementación tras la aceptación de ADR-0021–0025.
- Un escaneo de declaraciones cromáticas en los 17 CSS de componentes confirmó que el único componente con colores literales y fallbacks cromáticos es `BigsoSidebarComponent`; el resto expresa sus colores con tokens semánticos. Los literales del Sidebar y su override del consumidor quedan dentro del alcance propuesto por ADR-0021 y no se cambiaron sin aprobación.
- En la inspección visual del 2026-12-07, el contrato fuente del botón primario da contraste de texto blanco **2,99:1** sobre brand oscuro y **1,99:1** sobre hover oscuro. ADR-0024 propone un foreground semántico por tema; el valor y la implementación esperan decisión.
- En preview limpio con código vigente (`4331/sign-in`, dark, móvil), Lighthouse no marcó `BigsoButton`; el único contraste fallido fue un lockup de marca local a la biblioteca. El portal requiere sesión y redirige en el contexto aislado, así que no se repitió Lighthouse del menú autenticado.

## Regresiones funcionales del piloto — 2026-12-07

- La auditoría visual del equipo descubrió un contrato de valor en `BigsoSelect`: dos controles de miembro mostraban la primera opción aunque recibían IDs distintos. La biblioteca ahora refleja la opción según su valor y la regresión E2E confirma dos roles diferentes.
- La composición de los tres iconos de dashboard ahora define trazo `currentColor` y relleno `none`; el E2E en tema oscuro valida el color calculado contra el host `BigsoIconTile`.
- `@bigso/ui` pasó 35/35 pruebas unitarias y build. El piloto pasó tres regresiones E2E focalizadas, la suite completa 22/22 y build de producción con Node 22.22.3 / Angular 22.3.0. La inspección visual/accesible integral continúa pendiente.
- La revisión móvil del perfil encontró atributos `placeholder`/`autocomplete` convertidos a la cadena `null` y texto de input menor a 16 px con puntero táctil. `BigsoTextField` omite los atributos ausentes y eleva la tipografía táctil a 16 px; el E2E validó campos vacíos, medida de tipografía/alto y ausencia de scroll horizontal a 375 × 812.


## Estado posterior de hallazgos — 2026-12-09

Esta auditoría registra el estado previo a las decisiones ejecutivas. ADR-0021–0025 ya fueron aceptados e implementados: Sidebar consume tokens canónicos sin overrides de host, la CTA usa su superficie compartida, los dos botones IAM migraron a la variante destructiva, y el foreground primario se define por tema. El lockfile del piloto se reconcilió con ambos tarballs locales. La revisión visual/accesible integral sigue pendiente.

## Corte de revisión del piloto — 2026-12-10

- Inventario vigente: **19 componentes** según `docs/catalogo-de-componentes.md`. ADR-0026 añade `BigsoConfirmDialogComponent`; ambos usos de IAM están migrados. La inspección delegada confirma que no quedan `window.confirm/alert/prompt`, controles nativos interactivos locales ni clases `.button.danger` activas en las plantillas del piloto. Las listas de miembros son composiciones del host con superficies y controles de `@bigso/ui`.
- La revisión de `BigsoSiteHeaderComponent` confirmó que CTA/enlaces conservan al menos 12 px y 13 px; el anterior hallazgo de 6–10 px ya no aplica al CSS vigente.
- Para inspección visual se sirvieron datos ficticios con una API y un proxy enlazados a `127.0.0.1` (puertos 4303/4304), hacia el dev server del piloto (4302). No se cambió el código fuente, no se usó autenticación/SSO real y las mutaciones fueron simuladas.
- Las rutas `/portal`, `/portal/account`, `/portal/organization`, `/portal/team`, `/portal/roles`, `/portal/applications`, `/portal/products` y `/portal/billing` cargaron en escritorio a 1440 px, sin alertas visibles ni desbordamiento horizontal. `Productos` mostró ambos estados de integración; el aviso de carga estaba oculto. Se inspeccionó visualmente `Equipo` en tema claro y el dashboard en tema oscuro. El árbol accesible de `Equipo` expuso nombres de campos, selectores, casillas, botones y estados.
- La inspección puntual del diálogo en viewport de 375 px confirmó nombre/descripción accesibles, foco inicial en Cancelar y márgenes laterales de 16 px. La cobertura E2E 9/9 registrada arriba sigue siendo evidencia automatizada del diálogo, no cobertura visual completa de los 19 componentes.

**Fase 7 continúa abierta.** Falta una matriz completa, componente por componente, de variantes/estados en ambos temas y tamaños, contraste WCAG medido en runtime, navegación por teclado/foco en cada patrón, y verificación en Safari/iOS y con API/SSO real. Las comprobaciones de este corte son exploratorias; no certifican todos los estados ni justifican promover componentes a estables.
