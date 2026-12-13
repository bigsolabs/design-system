# Bigso Design System

Repositorio único para las definiciones corporativas de Bigso, sus tokens, la biblioteca Angular/Spartan, bloques, layouts, runbook y evidencia.

## Estructura

- `brand/`: fuentes normativas versionadas y logos.
- `inputs/baseline/`: copias generadas/sincronizadas desde `brand/`; no se editan por separado.
- `packages/tokens/`: paquete CSS `@bigso/tokens`.
- `packages/ui-angular/`: paquete Angular `@bigso/ui` y componentes compartidos.
- `apps/catalog/`: catálogo web de componentes, Blocks y Layouts; despliegue estático por GitHub Pages.
- `docs/`: ADRs, catálogos, hoja de ruta, procedimientos y evidencia.
- `packages/ui-angular/apps/p0-demo/`: solo en la rama `archive/p0-demo`; se excluye de `main`.

Los productos consumidores, como `mi-bigso-frontend`, permanecen en repositorios separados y adoptan los paquetes mediante su flujo de integración. Esta consolidación no migra el piloto ni publica paquetes.

## Objetivo y estado

El objetivo vigente, alcance y cierre están en [`docs/roadmap.md`](docs/roadmap.md). El P0 de componentes, Blocks y Layouts se encuentra implementado localmente; faltan la consolidación Git/remota y las decisiones futuras de versión/publicación. Los ADR aceptados son la fuente de decisiones; un ADR propuesto no autoriza implementación.

## Comandos locales

Desde la raíz:

```sh
npm run sync:baseline:check
npm run tokens
npm run tokens:check
npm run build --prefix packages/tokens
```

Para abrir el catálogo local, primero instala y compila los paquetes como indica [`apps/catalog/README.md`](apps/catalog/README.md), luego:

```sh
npm run catalog:start -- --port 44522
```

Abre `http://localhost:44522/`. GitHub Pages publica la versión estática en `https://bigsolabs.github.io/design-system/` cuando el workflow y la opción de Pages estén habilitados.

Desde `packages/ui-angular`:

```sh
npm ci --legacy-peer-deps
npm test
npm run build
```

La matriz de compatibilidad documenta la única combinación probada. No se infiere compatibilidad por rangos declarados.

## Gobierno y referencias

- Decisión de repositorio único: [ADR-0041](docs/decisions/0041-repositorio-unico-design-system.md).
- Componentes, Blocks y Layouts: [catálogos](docs/catalogo-de-componentes.md), [Blocks](docs/catalogo-blocks.md) y [Layouts](docs/catalogo-layouts.md).
- Uso y ownership: [guía de uso](docs/guia-de-uso.md), [propiedad de componentes](docs/component-ownership.md).
- Releases: preparar y publicar paquetes requiere gates y autorización específica; ver [checklist](docs/checklist-release.md).
