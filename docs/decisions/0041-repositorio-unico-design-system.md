# ADR-0041 — Un repositorio único para Bigso Design System

- **Estado:** Aceptado e implementado localmente; push pendiente de permiso en el remoto.
- **Fecha:** 2026-12-13.
- **Responsable de la decisión:** Carlos Montes.
- **Relacionados:** ADR-0001, ADR-0002, ADR-0003, ADR-0004, ADR-0031, ADR-0033 y ADR-0034.
- **Supersede:** la separación de repositorios descrita en ADR-0031 y ADR-0033.

## Contexto

La evolución de fundamentos, tokens, componentes Spartan, bloques, layouts y su runbook se estaba trabajando en dos repositorios. La separación hace más costoso mantener alineados contratos, CSS, biblioteca y ejemplo, y deja fuentes normativas fuera del control de versiones del sistema.

Carlos decidió conservar un solo repositorio, `bigso-design-system`, y añadir allí el contenido de Bigso UI. El remoto objetivo es `https://github.com/bigsolabs/design-system.git`. El README que ya existe en `main` debe conservarse; no se autoriza sobrescribir la rama remota.

## Decisión

El repositorio `bigso-design-system` será la fuente versionada de fundamentos, implementación y catálogo:

| Ruta | Responsabilidad |
|---|---|
| `brand/` | Fuentes corporativas normativas y logos necesarios para generar el sistema. |
| `inputs/baseline/` | Copias derivadas para los generadores; se validan contra `brand/`. |
| `packages/tokens/` | Paquete CSS de tokens corporativos y tema Spartan Bigso. |
| `packages/ui-angular/` | Biblioteca compartida Angular/Spartan y sus contratos. |
| `packages/ui-angular/apps/p0-demo/` | Runbook/demostración P0; se conserva únicamente en `archive/p0-demo`, no en `main`. |
| `docs/`, `tools/`, `scripts/`, `skills/` | Decisiones, gobierno, catálogos, evidencia, generadores y skill del sistema. |

Se preservarán ambos historiales Git: el historial actual de `bigso-design-system` permanece en la raíz y el de Bigso UI se incorporará con prefijo `packages/ui-angular`. Se organizarán y comprometerán los cambios locales de la biblioteca antes de integrarla. La demo P0 tendrá una rama durable `archive/p0-demo`; luego su carpeta se eliminará de `main` en un commit explícito.

Las fuentes corporativas antes mantenidas en el directorio padre se incluirán en `brand/`. `tools/sync-baseline.mjs` tomará esa ruta versionada por defecto. Se incluirán solo los archivos normativos y logos enumerados por el manifiesto, sin incorporar material ajeno al sistema.

Los productos consumidores (por ejemplo `mi-bigso-frontend`) siguen siendo repositorios separados. Esta decisión no migra consumidores, no publica paquetes npm, no define versiones, no depreca el repositorio remoto anterior de UI ni borra checkouts locales.

## Consecuencias

### Beneficios

- Una sola revisión y una misma historia para cambios coordinados de tokens y componentes.
- CI y documentación pueden verificar generación, biblioteca y demo con rutas del mismo checkout.
- P0-Demo queda recuperable sin formar parte de la rama principal.

### Costos y riesgos

- La raíz contiene subproyectos con sus propios `package.json` y lockfiles; los comandos deben indicar con claridad su directorio.
- Se debe mover el workflow de CI de UI a `.github/workflows/` en la raíz.
- Los historiales no son automáticamente una única línea temporal: UI se preserva como historial importado debajo de su prefijo.
- La sincronización externa deja de ser la fuente primaria: `brand/` será la fuente versionada del repositorio.
- El remoto tiene un commit inicial propio; la integración debe conservarlo y nunca usar force-push.

### Trabajo habilitado

- Incorporar el historial de UI como subárbol, registrar `archive/p0-demo`, retirar la demo de `main`, ajustar dependencias locales, CI, rutas y documentación.
- Crear commits de migración descriptivos y publicar `main` y `archive/p0-demo` en el remoto aprobado, únicamente con fast-forward o merge no destructivo.

## Evidencia de implementación local

- `main` contiene `brand/`, tokens y biblioteca UI; `packages/ui-angular/apps/p0-demo` no está presente.
- `archive/p0-demo` conserva la aplicación, su catálogo Spartan y una guía de reconstrucción local.
- La historia previa del remoto (`8bd2c65`) y de UI (`dc107a7` y anteriores) son ancestros alcanzables del historial integrado.
- Checks locales: baseline 10/10 sincronizado, 291 tokens generados/verificados, build de tokens y build de la biblioteca Angular pasaron con Node 22.22.3.
- GitHub rechazó `git push origin main archive/p0-demo` con HTTP 403: `Permission to bigsolabs/design-system.git denied to cmontesvergara`. No se forzó la actualización.

## Revisar esta decisión cuando

- El tamaño o los ciclos de release demuestren que la biblioteca requiere gobierno independiente.
- Un consumidor necesite un modelo de publicación que no pueda sostenerse desde este repositorio.
- El equipo acuerde una estrategia de versiones o automatización de publicación distinta.
