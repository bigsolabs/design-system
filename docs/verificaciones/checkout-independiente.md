# Verificación del checkout independiente

**Fecha:** 2026-12-06. **Fuente:** `brand` del workspace. **Objetivo:** revisar sincronización y reproducibilidad de la salida de tokens fuera del checkout principal.

## Resultado

- Desde una copia limpia sin `node_modules` ni `dist`, `npm ci --no-audit --no-fund --cache /private/tmp/npm-cache-bigso-independent` instaló las dos dependencias declaradas desde el lockfile.
- `npm run sync:baseline:check -- --source /Users/cmontes/BIGSO/brand` confirmó que los diez archivos derivados coinciden con la fuente.
- `npm run tokens` generó 257 tokens desde la copia sincronizada y `npm run tokens:check` pasó.
- `dist/tokens.css` generado en ambos checkouts resultó idéntico (SHA-1 `3de19e330f5aba3d11e991fc75e5e2f39b1144d4`).

## Límite

La verificación demuestra instalación desde lockfile y salida idéntica en el entorno temporal utilizado. No valida otros sistemas operativos, versiones de Node ni cada rango de compatibilidad de consumidores.
