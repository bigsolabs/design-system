# Hoja de ruta de Bigso Design System

## Estado de la consolidación en un solo repositorio

**Objetivo vigente:** dejar fundamentos, tokens y biblioteca Angular/Spartan en `bigsolabs/design-system`, con la demo P0 conservada únicamente en `archive/p0-demo`. La decisión ejecutiva está registrada en [ADR-0041](decisions/0041-repositorio-unico-design-system.md). Los consumidores siguen separados; no se publican paquetes ni se decide versión en esta fase.

| Entregable | Estado |
|---|---|
| Versionar en `brand/` las fuentes corporativas normativas y redirigir la sincronización del baseline | **Cerrado.** 10 fuentes versionadas; verificación de sincronía pasó. |
| Incorporar el historial actual de Bigso UI bajo `packages/ui-angular` | **Cerrado localmente.** Importado como subárbol; se conservan commits previos. |
| Crear `archive/p0-demo` con el catálogo completo y sus archivos de demo; retirarlos de la rama principal | **Cerrado localmente.** Demo conservada en la rama de archivo y retirada de `main`. |
| Actualizar rutas `file:`, lockfiles, CI de raíz, README y procedimientos para el monorepo | **Cerrado localmente.** Dependencia de tokens usa `file:../tokens`; lockfile regenerado sin red; CI está en `.github/workflows/ci.yml`. |
| Crear commits organizados preservando ambas historias y el README remoto | **Cerrado localmente.** Commit inicial remoto integrado sin force-push; commits de tokens, documentación, subárbol UI y retiro de demo registrados. |
| Publicar `main` y `archive/p0-demo` en `https://github.com/bigsolabs/design-system.git` sin sobrescribir historia remota | **Cerrado.** Ambas ramas fueron subidas y verificadas por hash. |
| Centralizar CI Node en `bigsolabs/.github` e integrar el primer caller | **Cerrado para CI de UI Angular.** Repositorio público creado; release reusable `v0.1.1` validado con actionlint y con el consumidor real. `design-system` conserva Node `22.22.3`, instalación `--legacy-peer-deps`, commitlint, tests y build; CI pasó en [run 50453276086](https://github.com/bigsolabs/design-system/actions/runs/50453276086). El deploy de Pages permanece local. El release OIDC no se integró porque el monorepo versiona tokens/UI de manera independiente; ver [ADR-0016](decisions/0016-versiones-y-releases.md). |
| Catálogo de componentes, Blocks y Layouts en la raíz de GitHub Pages | **Implementado y compilado localmente y en Actions. Pendiente habilitar Pages con permisos de administración y confirmar la URL.** `apps/catalog/` no incluye la app P0. Ver ADR-0042. |

**Criterio de consolidación:** ambas ramas existen en el remoto objetivo, `main` contiene fuentes, tokens, biblioteca y docs pero no `apps/p0-demo`, `archive/p0-demo` conserva el demo; el README remoto y ambos historiales siguen accesibles; el baseline, generación/build de tokens y build de UI pasan desde el checkout único. No requiere publicar npm, cambiar SemVer ni migrar el piloto.

**Criterio de cierre del catálogo Pages:** build de producción exitoso con base `/design-system/`, salida con `index.html` y fallback `404.html`, workflow desplegado desde `main`, Pages con origen GitHub Actions y URL pública comprobada.

El resto de este documento describe los cierres y evidencia de los objetivos de componentes, Blocks y Layouts anteriores a la consolidación. No representa nuevos gates abiertos para esos objetivos.

**Estado vigente:** el P0 de Bigso UI sigue cerrado. La etapa aprobada después del P0 —integrar el catálogo completo de componentes Spartan en el runbook— también quedó implementada localmente el 2026-12-12. Publicación y migración del piloto siguen fuera de ambos cierres.

## Objetivo P0 — cerrado el 2026-12-12

Se completaron G0–G5 conforme al objetivo aprobado. La revisión visual y de VoiceOver del CRUD principal fue aprobada por Carlos. El consumidor independiente de la skill instaló y compiló en estricto, pasó el recorrido funcional completo y ocho escaneos axe focalizados; dos errores de sincronización del guion y dos expectativas se corrigieron. Dos contrastes reales de sidebar clara se corrigieron usando tokens Bigso: marca 17.55:1 y grupo 8.46:1. Axe final no registró violaciones en esos ocho escaneos; retuvo observaciones indeterminadas ARIA/contraste, documentadas como límites del escaneo.

El catálogo validó 48 IDs únicos: exports de 28 contratos con código, evidencia ejecutable para 19 convenios/patrones y ficha documental para Gallery, excluida del layout CRUD según alcance. La biblioteca y el consumidor pasaron instalación/build estrictos, 43 unitarias y ocho recorridos CRUD; la tabla pasó verificación semántica de orden en cuatro combinaciones. Se corrigió la tabla según Spartan Luma y quedaron registradas las fuentes.

**Alcance del cierre:** se cierra el P0 de diseño/implementación/verificación local. No hubo publicación npm ni migración del piloto. El piloto sigue usando su paquete previo; compatibilidad se comprobó focalmente en una copia. El paquete se mantiene candidato local `0.0.0-local`, sin promesa de soporte adicional.

## Objetivo vigente desde el 2026-12-11

[Bigso UI P0](propuestas/objetivo-bigso-ui-p0.md) sustituye la obligación de 92 rutas. [ADR-0031](decisions/0031-redireccion-a-sistema-bigso-ui-p0.md) registra la redirección y [ADR-0032](decisions/0032-luma-y-excepciones-corporativas.md) adopta Luma con excepciones explícitas.

El [catálogo P0](catalogo-p0.md) fija 18 componentes, ocho bloques y dos layouts. El candidato Luma está integrado en Bigso UI y se ha probado en aislamiento. El piloto no está migrado a este candidato.

| Puerta | Estado final |
|---|---|
| G0 — contrato y alcance | **Cerrada.** ADR-0031/32/33 y catálogo exacto. |
| G1 — auditoría y viabilidad | **Cerrada.** APIs reales, consumidor estricto, matriz de fuentes y catálogo de 48 IDs. |
| G2 — fundamentos y contratos | **Cerrada para P0.** Luma, excepciones, componentes y bloques implementados en candidato local; exports y contratos cotejados. |
| G3 — CRUD y referencia | **Cerrada.** 43 pruebas unitarias, ocho recorridos de navegador en cuatro anchos y dos temas, estados, foco/teclado y revisión visual/VoiceOver de Carlos. |
| G4 — distribución y piloto | **Cerrada para el corte local.** `npm ci` estricto de biblioteca, ejemplo y consumidor independiente; build Angular y CSS de producción. La migración del piloto permanece fuera de este cierre. |
| G5 — auditoría y aceptación | **Cerrada.** Axe sin violaciones críticas/serias en el ejemplo principal y sin violaciones en ocho barridos estabilizados del consumidor de skill; revisión manual de contraste/foco y aprobación humana del ejemplo registradas. |

La [trazabilidad de tabla Luma](verificaciones/trazabilidad-tabla-p0.md), la [matriz de evidencia por ID](verificaciones/evidencia-catalogo-p0.md), la [verificación del artefacto final](verificaciones/tabla-luma-p0/README.md) y la [corrección de contraste del consumidor](verificaciones/ensayo-skill-final/correccion-contraste/README.md) forman la evidencia de cierre. Los estados indeterminados que axe no pudo evaluar y su alcance figuran en los respectivos informes; no se interpretan como fallos ni como pases. No se publica ni migra el piloto. P1/P2 quedan para otro objetivo.

## Catálogo integral de componentes Spartan — cerrado localmente

Por solicitud de Carlos, el runbook de Bigso UI se alimentó directamente desde el repositorio Spartan descargado en el entorno, fijando la etiqueta `v1.11.2`. [ADR-0034](decisions/0034-catalogo-integral-de-componentes-spartan.md) registra la decisión y el [objetivo acotado](propuestas/objetivo-catalogo-integral-spartan.md) define su cierre.

Se integraron las 65 fichas oficiales, 524 demos diferidas, contratos Brain/Helm, snippets y enlaces de procedencia. La biblioteca y el runbook pasaron build de producción; Accordion se revisó en ambos temas. El build final queda sin las advertencias de selectores `tw-animate-css`, corregidas en la aplicación de desarrollo preservando su licencia. La [evidencia del catálogo](verificaciones/catalogo-integral-spartan-v1.11.2.md) documenta las adaptaciones al baseline. Este cierre no declara revisión manual de cada demo/estado ni modifica el checkout Spartan.

La homologación de colores de Luma con Bigso sigue preservando la hoja oficial y la geometría de Spartan. La distribución evoluciona a una hoja independiente y autosuficiente de `@bigso/tokens`, definida por [ADR-0036](decisions/0036-tema-spartan-bigso-autonomo.md); los valores predeterminados salen del contrato corporativo y los overrides por usuario/tenant quedan para una fase futura. La instalación y el build del consumidor, más una revisión del Sidebar en ambos temas, constan en la [evidencia](verificaciones/tema-spartan-bigso.md). El corte anterior mantuvo el sidebar oscuro según ADR-0021/0032; ADR-0040 sustituye esa excepción por colores derivados del tema activo.

**Actualización de ADR-0040 (2026-12-12):** los seis tokens del sidebar ahora se derivan de los colores de superficie, texto, acento, borde y foco del tema activo. Esta decisión sustituye la excepción de sidebar oscuro fijo descrita arriba; los contratos de color y la demostración actualizada quedan en la [evidencia de Layouts](verificaciones/layouts-local-2026-12-12.md).

**Etapa actual:** Blocks y el catálogo mínimo de Layouts quedaron cerrados localmente el 2026-12-12. No implica migrar el piloto, publicar paquetes ni ampliar el catálogo de componentes Spartan.

## Layouts — cerrado localmente

Carlos aprobó el catálogo mínimo en [ADR-0039](decisions/0039-catalogo-y-alcance-de-layouts.md). Se implementaron y exportaron Application Shell, Dashboard, Collection / CRUD, Entity Detail, Master–Detail, Settings, Authentication, Wizard, Workspace, Documentation y Marketing; cada uno cuenta con API documentada y demo navegable en el runbook. La lógica de producto y navegación permanece en el host. La plantilla administrativa de ADR-0027 sigue separada.

La biblioteca y el runbook compilan en la combinación probada; el paquete local se instaló desde lockfile. La evidencia incluye Lighthouse móvil en claro, revisión visual de escritorio en oscuro y verificaciones funcionales de interacciones representativas; no pretende certificar cada estado en cada combinación de tema y viewport. Detalle: [verificación local de Layouts](verificaciones/layouts-local-2026-12-12.md). La vista está en [http://127.0.0.1:47007/?demo=layouts](http://127.0.0.1:47007/?demo=layouts). El corte queda cerrado; extensiones requieren un objetivo y aprobación de alcance separados.

## Blocks — cerrado localmente el 2026-12-12

Se completó el [catálogo exacto de 12 Blocks](catalogo-blocks.md), la [documentación de sus contratos](blocks-api.md), la exportación pública, las demos en `@bigso/ui` y la [evidencia de build, instalación, accesibilidad y revisión visual](verificaciones/blocks-local-2026-12-12.md). Los componentes P0 existentes se conservaron. La vista local está en `http://127.0.0.1:47003/?demo=blocks`.

**Cierre de alcance:** no se migró `mi-bigso-frontend`, no se publicó el paquete. Los Layouts quedaron implementados localmente según el catálogo aprobado en ADR-0039.

## Segunda tanda de Blocks — implementada localmente

BL-04 usa `HlmSelect` de Spartan y conserva su modelo/evento. Carlos aprobó ADR-0038; BL-13 a BL-17 están implementados localmente, documentados y verificados desde el consumidor independiente. Se usan APIs públicas de Spartan; los inputs nativos de archivo quedan encapsulados tras botones accesibles, pues Spartan no exporta selector. `npm ci --ignore-scripts` (329 paquetes; cero vulnerabilidades) y build de producción pasan. Revisión visual claro 375×812 y oscuro escritorio; no hay overflow horizontal en móvil; avance de BL-16 mueve foco al nuevo encabezado. Sin publicación ni migración del piloto. Evidencia: [auditoría e implementación ADR-0038](verificaciones/adr0038-auditoria-apis-2026-12-12.md).

## Fases del plan original (historial; sustituido por el objetivo P0)

La tabla siguiente conserva el estado del plan amplio anterior y no reabre gates del P0 cerrado. Sus pendientes corresponden al alcance original de adopción del piloto y operación futura.

| Fase | Resultado histórico | ADRs y condición de avance |
|---|---|---|
| **0. Base del proyecto** | Repositorio, reglas, idioma, delegación e inventario de fuentes. | **Completada:** repo aislado, reglas en español, plantilla/hoja de ruta/inventario presentes y ADR-0001, ADR-0005 y ADR-0006 aceptados. ADR-0001 se alineó con los gates de delegación del ADR-0006. |
| **1. Propósito y límites** | Objetivos, exclusiones y relación entre fundamentos corporativos, Bigso UI y sistemas propios de producto. | **Completada:** ADR-0009 aceptado. |
| **2. Fuente normativa y propiedad** | Fuente canónica del contrato; reglas para componentes compartidos, propios y promoción. | **Completada:** ADR-0002, ADR-0003 y ADR-0011 aceptados; reglas registradas en `docs/component-ownership.md`. ADR-0015 añade plantilla y registro común de procedencia. |
| **3. Prueba de viabilidad** | Aplicación Angular de prueba con tokens, un componente compartido y uno propio; evidencia de estilos, temas, dependencias y esfuerzo cualitativo de adopción (pasos, ajustes y bloqueos, sin medición de horas). | **Completada:** ADR-0004 aceptado. `@bigso/ui` se construye y consume desde tarball local; el piloto integra Tailwind v4/Spartan y los tokens del contrato. La evidencia inicial cubrió el menú compartido y un sidebar propio; bajo ADR-0020, el sidebar también se trasladó a `@bigso/ui` para el piloto. Pasaron checks de baseline/tokens, compilación Angular 22.3 y build de producción. Preview con datos ficticios cubrió ambos temas, tenant y cierres de sesión simulados, más el drawer móvil a 375×812 (foco, límites Tab/Shift+Tab, Escape y navegación). No se publicó el paquete. Evidencia en `docs/verificaciones/piloto-local.md`. |
| **4. Fundamentos ejecutables** | Generación de tokens y temas desde la fuente acordada, separados de los temas particulares de cada producto. | **Completada.** El generador resuelve referencias, detecta conflictos y produce tokens claros/oscuros desde el contrato. La verificación del checkout independiente del 2026-12-06 cubrió `npm ci`, sincronización de diez archivos y generación/verificación; su salida idéntica es evidencia de ese snapshot/entorno, no de otros entornos o revisiones. La cifra histórica de 257 tokens quedó superada por la ampliación del contrato. Cada producto decide si adopta modo oscuro globalmente. Evidencia en `docs/verificaciones/checkout-independiente.md` y `docs/verificaciones/generadores-tokens.md`. |
| **5. MVP de componentes** | Primer incremento documentado y verificable, incluido el menú de perfil compartido y el sidebar del piloto. | **Completada:** ADR-0010 aceptado. El menú compartido y el sidebar están implementados e integrados. ADR-0020 cambia la ubicación del sidebar solo para el piloto: ahora es componente **Piloto** exportado por `@bigso/ui`. DataTable y calendarios personalizados requieren necesidad demostrada. |
| **6. Documentación y agentes** | Catálogo, ejemplos y guía `bigso-ui`, incluido el flujo para componentes propios. | **Completada en versión inicial y actualizada por ADR-0020:** catálogo, guía de uso, ownership y reglas de agentes describen las piezas actuales de `@bigso/ui` y el límite propio del piloto. La regla híbrida para otros productos se conserva. |
| **7. Piloto en producto** | Adoptar tokens y todos los componentes visuales desde `@bigso/ui`; mantener páginas, datos, permisos y composición de pantalla en el producto; cumplir el contrato de cada pieza. | **Adopción avanzada; verificación visual integral pendiente.** ADR-0021–0026 aceptados e implementados. El piloto consume Sidebar y superficies desde `@bigso/ui`, usa variante destructiva y CTA compartida, y reemplazó las dos confirmaciones nativas de IAM por `BigsoConfirmDialogComponent`; los servicios y reglas siguen en el host. Biblioteca: 40/40 unitarias y build. Piloto: `npm ci`, `npm run check` y suite E2E de referencia 9/9; lockfile y SRI local coinciden. El E2E valida foco inicial seguro, Escape, retorno de foco, confirmación, tokens en claro/oscuro y posición en viewport de 375 px. Restan la revisión visual/accesible completa de los 19 componentes y estados, validación completa del gradiente/estados CTA, Safari/iOS y API/SSO real. No se publicó/deprecó. Evidencia en [`docs/verificaciones/piloto-local.md`](verificaciones/piloto-local.md). |
| **8. Gobierno y crecimiento** | Responsables, contribuciones, versiones, compatibilidad, releases y ciclo de vida de componentes. | **Gobernanza documentada; operación condicionada:** ADR-0014/15/16/17/18/19/20/26 aceptados; matriz, plantilla de procedencia, registro de avisos, roster y checklists separados de UI y tokens implementados. Carlos Montes es Responsable del sistema y mantenedor provisional de `@bigso/ui`, `@bigso/tokens` y cada componente actual; los diecinueve componentes actuales siguen en Piloto. La biblioteca compila con el baseline exacto de Angular 22.3.0, ng-packagr 22.3.0 y TypeScript 6.0.3; el tarball se instaló en el piloto y pasó `npm run check`. La matriz solo cubre Angular 22.3, Tailwind 4.3.5, Spartan 1.11.2/1.10.0 y peers exactos. Los valores de `body-muted` están en `brand`. El job de publicación automática se retiró; están documentados los procedimientos de verificación local y de preparación/revisión de candidato. Bootstrap publicado manualmente en npm el 2026-12-18: `@bigso/tokens@0.1.0` y `@bigso/ui@0.1.0`; metadatos y SRI verificados. Migración del piloto y Trusted Publishing posterior siguen pendientes; todo release requiere el gate del ADR-0016. |

**Actualización de releases (2026-12-18):** se eligió Semantic Release con `semantic-release-monorepo` para calcular versiones independientes de tokens y UI. El bootstrap manual de `@bigso/tokens@0.1.0` y `@bigso/ui@0.1.0` ya está publicado y verificado desde npm; los manifiestos fuente reflejan `0.1.0`. Trusted Publishing posterior sigue pendiente: falta diseñar y validar el workflow que conserva la aprobación de paquete, versión, SRI y registro exigida por ADR-0016. El Trusted Publisher se configurará cuando ese primer release OIDC esté preparado.

## Ciclo histórico sustituido — 92 rutas

El 10 de diciembre se aprobó el [objetivo Bigso con Spartan y patrones de TailAdmin](propuestas/objetivo-bigso-spartan-tailadmin.md). Sus límites y la condición de entrega única quedan registrados en [ADR-0028](decisions/0028-alcance-de-referencia-spartan-tailadmin.md).

La ejecución cuenta con [matriz de 92 rutas](matriz-spartan-tailadmin.md), decisiones de [iconografía](decisions/0029-iconografia-lucide-con-spartan.md) y [estilo Maia](decisions/0030-maia-estilo-base-de-spartan.md), y [evidencia de la primera integración del layout](verificaciones/referencia-spartan-maia.md). El objetivo ampliado fue sustituido por ADR-0031, sin declararlo cumplido.

Hay 66 rutas verificadas de 92. La [vista de Archivos](verificaciones/referencia-spartan-maia.md#archivos) está cerrada. Las [dos vistas de tablas](verificaciones/referencia-spartan-maia.md#tablas) están cerradas. Las [dos vistas de tareas](verificaciones/referencia-spartan-maia.md#tareas) están cerradas. La [vista de planes](verificaciones/referencia-spartan-maia.md#planes) está cerrada. Las [siete vistas de gráficas y mapas](verificaciones/referencia-spartan-maia.md#gráficas-y-mapas) están cerradas. Las [doce páginas de estado](verificaciones/referencia-spartan-maia.md#páginas-de-estado) están cerradas. El [sidebar compartido](verificaciones/referencia-spartan-maia.md#cierre-del-sidebar) queda cerrado para los seis marcos, el portal piloto y la plantilla. Las [cinco composiciones del piloto](verificaciones/alcance-piloto-spartan.md) y la [plantilla administrativa en consumidor independiente](verificaciones/plantilla-admin-independiente.md) tienen evidencia propia.

Para cada decisión: reunir contexto y opciones; redactar ADR; esperar revisión y confirmación; aceptar o rechazar; implementar lo que habilite y actualizar esta hoja de ruta. Un ADR propuesto no autoriza implementación dependiente de esa decisión.

## Decisiones ejecutivas pendientes por gate

### Antes de publicar paquetes o declarar componentes estables

- Definir la versión SemVer inicial de cada paquete que vaya a publicarse. `0.0.0-local` identifica los tarballs de prueba y no fija versiones públicas.
- Revalidar disponibilidad de cada nombre de paquete inmediatamente antes de publicar y obtener autorización específica para paquete, versión, artefacto y destino. `npm view @bigso/ui` devolvió `E404 Not Found` el 2026-12-06; esto no reserva el nombre. La autorización general de npm público como canal objetivo no autoriza una publicación.

### Solo si se amplía compatibilidad o aparecen consumidores con copias

- La compatibilidad inicial queda limitada a la combinación probada en el piloto: Angular 22.3.0, Tailwind CSS 4.3.5, Spartan Brain 1.11.2 y Spartan CLI 1.10.0; Node 22.22.3 se usa para compilar. Antes de declarar compatibilidad adicional, agregar builds de consumidores a CI para las versiones/rangos que se quieran admitir (ADR-0014).
- Antes de que existan productos con copias locales de código compartido, definir canal y frecuencia de notificación proactiva que complementen el registro documental (ADR-0015).
- Reabrir la evaluación de recetas o distribución de fuente compartida si otro producto pide copiar una fuente central o si su adopción queda bloqueada por una capacidad que el paquete no resuelve. La experiencia del piloto no basta para generalizar (ADR-0004).

### Gate ejecutivo de tokens

- La adopción del nuevo valor en el piloto y otros productos se revisa por consumidor; no se actualizan automáticamente los lockfiles ni se publica un paquete (ADR-0019).

Las estimaciones se definirán después de cerrar alcance y ejecutar la prueba técnica.

La auditoría estática componente por componente de la iteración actual está en [`docs/verificaciones/auditoria-estatica-componentes-ui.md`](verificaciones/auditoria-estatica-componentes-ui.md); su cobertura parcial no cierra la revisión visual/accesible de fase 7.

La regresión de nombre accesible del menú de perfil se corrigió y pasó en unitarias/E2E; el reporte Lighthouse del puerto 4201 corresponde a un bundle viejo. En el preview actual, `/design-system` pasó Lighthouse 100/100 en móvil claro y escritorio oscuro; esto no sustituye la revisión integral de componentes de fase 7.

En el preview local se revisaron dashboard claro y productos oscuros a 375 × 812, además del drawer y menú de perfil por teclado. La ruta `/portal/roles` no tiene backend de preview: su endpoint responde HTML de la SPA en lugar de JSON; esa vista no acredita los estados con datos de IAM.



En la ruta pública `/sign-in` del preview aislado actual (`4331`), Lighthouse no reportó contraste insuficiente en `BigsoButton`; sí encontró el lockup de producto definido en CSS local del host. El portal protegido redirigió a acceso en la sesión aislada, por lo que no se repitió Lighthouse autenticado.
