# ADR-0031 — Redirección a Bigso UI P0

- Estado: Aceptado por Carlos Montes el 2026-12-11.
- Responsable: Carlos Montes.
- Sustituye: ADR-0028 en alcance y criterios de cierre. Acota ADR-0027 al corte P0.
- Relacionados: ADR-0002, 0003, 0004, 0013–0020, 0029 y 0032.

**Actualización de ubicación por [ADR-0033](0033-catalogo-y-ejemplo-en-repositorio-ui.md): catálogo y ejemplo CRUD en el repositorio UI, piloto en producto. El texto original de ubicación se conserva como antecedente.**

## Contexto

La ejecución por páginas incentivó composición decidida durante la implementación y confundió cobertura de demostraciones con madurez del sistema. El usuario aprobó redirigir el objetivo hacia la especificación maestra, con reconciliaciones explícitas y catálogo exacto antes de implementar.

## Decisión

Rige el [objetivo P0](../propuestas/objetivo-bigso-ui-p0.md). La [especificación original](../propuestas/bigso-ui-master-specification-v0.1.0-original.md) se conserva como entrada propuesta, subordinada a este ADR y ADR-0032. Sus instrucciones y catálogos no autorizan automáticamente cambios ni convierten APIs conceptuales en existentes.

Se mantienen repositorios separados. `bigso-design-system` conserva definiciones, generadores y paquete de tokens existente. `@bigso/ui` conserva implementación transversal en su repositorio actual. `mi-bigso-frontend` conserva referencia, composición y piloto. No se reubica código para reproducir el árbol ilustrativo de la especificación.

Se conservan `@bigso/tokens`, `@bigso/ui`, Lucide (ADR-0029), canal objetivo npm público y gate específico de publicación. Brain versionado y Helm mantenido centralmente siguen vigentes. No se exige Nx, pnpm, MCP propio ni nuevos puntos de entrada secundarios.

El cierre deja de depender de 92 rutas, cinco composiciones independientes y dashboard de plantilla. El corte obligatorio es un sistema finito capaz de construir el CRUD de clientes con L01/L03. La plantilla de partida incluye ese shell y CRUD y se prueba en consumidor independiente. Las 66 rutas registradas como verificadas quedan como evidencia histórica, sin acreditar cumplimiento de P0 o Luma. No se borran ni migran automáticamente las restantes.

La aplicación aporta clientes ficticios y operaciones en memoria, rutas, permisos y servicios. La biblioteca recibe datos y emite intenciones. Se conserva el modelo híbrido general y la regla específica del piloto ADR-0020. El menú de perfil y autenticación existentes requieren regresión en la superficie afectada, sin extender el trabajo a toda la aplicación.

Los 18 componentes, ocho bloques y dos layouts del [catálogo P0](../catalogo-p0.md) son la descomposición técnica inicial del alcance aprobado, con estado definido y API aún por acreditar. Ningún elemento se declara implementado, estable o aceptado visualmente por figurar allí. El paso siguiente es revisar contratos y correspondencia con APIs reales, antes de modificar UI.

PatternFly, Carbon, TailAdmin, shadcn y Preline son referencias consultables ante una brecha concreta. Spartan conserva prioridad para implementación e interacción. Registrar fuente, versión, licencia y adaptación cuando se incorpore material. No realizar una investigación exhaustiva de todas las referencias.

## Consecuencias

P1/P2 y nuevas pantallas quedan fuera. Las evidencias anteriores se reutilizan solo tras comprobar aplicabilidad. No se publica, depreca ni migra otro producto. El cambio de objetivo no equivale a haber completado el objetivo anterior. Carlos conserva todos los roles provisionales.
