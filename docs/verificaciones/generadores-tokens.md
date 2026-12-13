# Comparación de generadores de tokens

**Fecha:** 2026-12-06. **Tipo:** comparación estática; no se ejecutaron generadores ni se modificaron archivos del piloto.

## Archivos comparados

- `inputs/baseline/build-theme.mjs`, copia derivada de `brand/build-theme.mjs`; genera `brand/theme.css`.
- `tools/build-tokens.mjs`; toma el contrato sincronizado en `inputs/baseline/` y genera `dist/tokens.css`.
- `/Users/cmontes/BIGSO/mi-bigso-frontend/scripts/build-design-system-tokens.mjs`; copia usada por el piloto y configurada para generar `src/assets/design-system/tokens.css`.
- Contrato derivado `inputs/baseline/bigso-corporate-design-system.contract.yaml` y contrato del piloto `src/assets/design-system/sources/bigso-corporate-design-system.contract.yaml`.

## Método y resultados

Desde la raíz de `bigso-design-system` en macOS:

```sh
export PILOTO=/Users/cmontes/BIGSO/mi-bigso-frontend
cmp -s inputs/baseline/bigso-corporate-design-system.contract.yaml "$PILOTO/src/assets/design-system/sources/bigso-corporate-design-system.contract.yaml"
diff -u tools/build-tokens.mjs "$PILOTO/scripts/build-design-system-tokens.mjs"
shasum -a 256 dist/tokens.css "$PILOTO/src/assets/design-system/tokens.css"
```

- `cmp` terminó con código `0`: las copias del contrato son idénticas.
- `diff` mostró solo dos diferencias, ambas rutas predeterminadas: contrato de entrada y archivo de salida. El piloto lee desde `src/assets/design-system/sources/` y escribe en `src/assets/design-system/`; el generador del sistema lee desde `inputs/baseline/` y escribe en `dist/`.
- `shasum -a 256` dio `7d9b62d1b24a9114fc0b0e1be8d51623dc181d3d9bdad514cef07c697d6cce05` para ambos CSS presentes en los workspaces.

`inputs/baseline/build-theme.mjs` es otro generador y no se comparó por igualdad de código o salida: su destino es el `theme.css` de marca. `tools/build-tokens.mjs` emite el artefacto de tokens del consumidor, incluidos `glass` y `css_custom_properties`; se documentan como artefactos separados.

## Alcance

Esta comparación representa los archivos presentes en el workspace el 2026-12-06. No se regeneraron los CSS: el hash confirma igualdad de los artefactos existentes, no que una nueva ejecución produzca necesariamente esos bytes. Tampoco valida el build de Angular ni establece que una actualización futura del generador del piloto se sincronice automáticamente.
