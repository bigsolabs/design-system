# ADR-0042 — Catálogo web estático en GitHub Pages

- **Estado:** Aceptado e implementado; build local y artefacto de Actions verificados. Despliegue público pendiente de habilitar Pages.
- **Fecha:** 2026-12-13.
- **Responsable de la decisión:** Carlos Montes.
- **Relacionados:** ADR-0033, ADR-0034, ADR-0037, ADR-0038, ADR-0039 y ADR-0041.

## Contexto

El catálogo y los ejemplos se habían alojado en `apps/p0-demo`, junto con una vista CRUD de demostración. ADR-0041 archivó esa aplicación en `archive/p0-demo` y quitó su carpeta de `main`. Se necesita una vista pública de seguimiento del sistema actual sin volver a poner P0-Demo en la rama principal.

GitHub Pages sirve archivos estáticos; no ejecuta `ng serve` ni un servidor Angular. El repositorio ya conserva la biblioteca Angular y sus fuentes, por lo que puede compilar una app de catálogo y publicar su salida estática desde GitHub Actions.

## Decisión

- Mantener en `apps/catalog/` una aplicación Angular consumidora de `@bigso/ui` y `@bigso/tokens`.
- La portada abre el catálogo de componentes; la app ofrece vistas Spartan, superficies Bigso, Blocks y Layouts. No incorpora la vista CRUD de clientes, autenticación, servicios ni datos de producto de P0-Demo.
- Las rutas visibles usan el prefijo de Pages del proyecto, `/design-system/`; la compilación pública genera fallback `404.html` para enlaces directos a ejemplos.
- `.github/workflows/pages.yml` compila las fuentes de `brand/`, tokens, biblioteca y catálogo; los PR ejecutan build y solo `main` despliega.
- El sitio público esperado es `https://bigsolabs.github.io/design-system/`. GitHub Pages debe configurarse con origen `GitHub Actions`.
- El sitio es deliberadamente público y muestra código/ejemplos. No se exponen datos de consumidores ni secretos.
- La ficha `Message Scroller` conserva descripción, API y enlace oficial. Sus demos ejecutables quedan temporalmente fuera del build porque Angular 22.3.0 no acepta los metadatos publicados de esa API en Spartan Brain 1.11.2; no se cambia la matriz de compatibilidad para sortearlo.

## Consecuencias

### Beneficios

- El root público ofrece una entrada directa a componentes, Blocks y Layouts y no sirve la aplicación P0 archivada.
- Los cambios de fundamentos y UI se reflejan mediante un build trazable desde el mismo commit.
- El sitio no necesita backend ni un servidor persistente.

### Costos y riesgos

- La aplicación requiere build de tokens y biblioteca antes de compilar el consumidor.
- Los sitios de repositorio viven bajo `/design-system/`; los assets y enlaces deben respetar esa base.
- GitHub Pages publica el contenido en Internet y requiere permisos Pages y Actions en el repositorio.
- No todas las demos fuente son ejecutables con el baseline actual; las excepciones están indicadas en el catálogo.

## Verificación y cierre

El build local y el job `build` de Actions finalizaron correctamente; ambos generaron el artefacto estático con `index.html` y `404.html`. El job `deploy` recibió `404` porque Pages aún no está habilitado. La API confirmó `has_pages: false`; la cuenta disponible puede hacer push, pero no tiene permisos de administración para habilitarlo. La ficha de Message Scroller conserva descripción, API y enlace oficial, mientras sus demos ejecutables se omiten por el error de compilación registrado durante el primer build local.
