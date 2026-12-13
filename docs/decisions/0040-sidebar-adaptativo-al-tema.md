# ADR-0040 — Sidebar adaptativo al tema

- **Estado:** Aceptado e implementado localmente.
- **Fecha:** 2026-12-12.
- **Responsable y decisor:** Carlos Montes.
- **Sustituye parcialmente:** la paleta fija de ADR-0021 y la excepción EX01 de ADR-0032. Se conserva el uso de roles semánticos y el foco visible.
- **Relacionado:** ADR-0003, ADR-0013, ADR-0021, ADR-0032 y ADR-0039.

## Contexto

ADR-0021 fijó una superficie oscura para el sidebar en los dos temas. En las vistas del runbook eso hacía que el sidebar no reflejara el tema claro. La captura de revisión también mostró que cada página repetía el título y la descripción del Layout.

## Decisión

Los seis tokens semánticos de sidebar se derivan de los tokens generales del tema activo, sin introducir colores independientes:

| Rol | Tema claro | Tema oscuro |
|---|---|---|
| Superficie | `colors.surface` | `colors_dark.surface-raised` |
| Texto principal | `colors.ink` | `colors_dark.ink` |
| Texto secundario | `colors.body-muted` | `colors_dark.body-muted` |
| Estado activo | `colors.brand-surface` | `colors_dark.brand-surface` |
| Separador | `colors.border` | `colors_dark.border` |
| Foco | `colors.brand` | `colors_dark.brand` |

La hoja generada de Spartan conserva los nombres de tokens que Luma espera. El sidebar toma una superficie clara y texto oscuro en tema claro, y una superficie elevada y texto claro en tema oscuro.

El Application Shell es quien posee la navegación lateral persistente. Las páginas Dashboard, CRUD, Entity Detail, Master–Detail, Settings y Workspace pueden compartir el shell de una aplicación. No se asigna un sidebar independiente a cada tipo de página. El catálogo muestra tres composiciones de shell —Administración, Workspace y Organización— para que el consumidor elija según su arquitectura de información. Authentication y Marketing permanecen sin sidebar; Documentation usa su índice de navegación como composición propia.

## Consecuencias y límites

- Se actualiza la fuente canónica `brand`, se sincroniza la copia del repositorio de diseño y se regeneran `theme.css`, `tokens.css` y `spartan-bigso.css`.
- Se actualiza el runbook local para mostrar una sola ficha/título por Layout y las tres composiciones de sidebar.
- El cambio reemplaza el sidebar oscuro fijo; no autoriza publicar paquetes ni migrar el piloto.
- No altera radios, sombras, contratos de componentes ni las APIs del consumidor.

## Verificación

La evidencia de generación, build y revisión visual se registra en [layouts-local-2026-12-12.md](../verificaciones/layouts-local-2026-12-12.md).
