# Preparar un paquete de verificación local

Este procedimiento crea artefactos reproducibles en `0.0.0-local` y los prueba en una copia temporal de `mi-bigso-frontend`. Sirve para revisar el paquete y su integración; **no crea un release publicable** ni autoriza publicación. La versión inicial SemVer, el cambio del peer `@bigso/tokens`, la disponibilidad del nombre y la autorización de publicar siguen siendo gates separados de ADR-0016.

## 1. Fijar el snapshot

Usar Node `22.22.3` con `fnm`. Registrar el commit y comprobar `git status --short` en el repositorio de este sistema y, si se prueba integración, en el repositorio consumidor:

- `/Users/cmontes/BIGSO/brand/bigso-design-system` (incluye tokens y biblioteca Angular)
- `/Users/cmontes/BIGSO/mi-bigso-frontend`

Para una verificación candidata, preferir snapshots limpios. Si se verifica código sin commit, guardar también los diffs staged/no staged, archivos sin seguimiento y sus hashes en el expediente; no identificar el resultado solo con el SHA de `HEAD`.

Crear un directorio nuevo y vacío y asignar su ruta a `$CANDIDATE_DIR`. Crear antes de empaquetar sus carpetas `tokens` y `ui`; conservar los artefactos generados allí para evitar reemplazar los tarballs de integración.

```sh
mkdir -p "$CANDIDATE_DIR/tokens" "$CANDIDATE_DIR/ui"
```

## 2. Empaquetar tokens

Desde `bigso-design-system`, elegir un directorio nuevo y vacío en `$CANDIDATE_DIR`:

```sh
fnm exec --using 22.22.3 -- npm run sync:baseline:check
fnm exec --using 22.22.3 -- npm run tokens:check
fnm exec --using 22.22.3 -- npm pack ./packages/tokens --pack-destination "$CANDIDATE_DIR/tokens"
```

`npm pack` ejecuta `prepack` y genera `dist/tokens.css` desde el contrato sincronizado. No usar `npm run tokens:pack` en este flujo: escribe en el directorio fijo de ADR-0019 y puede sustituir ese artefacto de integración.

## 3. Empaquetar Bigso UI

Desde `packages/ui-angular`:

```sh
fnm exec --using 22.22.3 -- npm ci --offline --legacy-peer-deps
fnm exec --using 22.22.3 -- npm test
fnm exec --using 22.22.3 -- npm run build
fnm exec --using 22.22.3 -- npm pack --pack-destination "$CANDIDATE_DIR/ui"
```

`npm pack` crea el tarball local y no publica. El `npm ci` offline evita actualizar dependencias desde el registro durante esta verificación. Si la caché local no basta, registrar el bloqueo y detenerse; no cambiar a instalación en línea dentro de este procedimiento.

## 4. Verificar en una copia temporal del piloto

Crear `$CANDIDATE_DIR/consumer` como copia del snapshot de `mi-bigso-frontend`, sin `node_modules` ni `dist`. Para respetar las rutas `file:` del lockfile, crear también estos directorios relativos al consumidor:

```text
$CANDIDATE_DIR/brand/bigso-design-system/dist/adr-0019-body-muted/
$CANDIDATE_DIR/@bigso/ui-angular/dist/
```

Copiar allí, con sus nombres originales, los tarballs empaquetados en los pasos 2 y 3. En la copia temporal solamente, regenerar el lockfile offline y luego instalar y verificar:

```sh
cd "$CANDIDATE_DIR/consumer"
fnm exec --using 22.22.3 -- npm install --package-lock-only --offline --legacy-peer-deps
```

Antes de instalar, comparar el SRI SHA-512 impreso por `npm pack` con `integrity` para `node_modules/@bigso/ui` y `node_modules/@bigso/tokens` en el lockfile temporal. `npm ci` también debe rechazar cualquier discrepancia.

```sh
fnm exec --using 22.22.3 -- npm ci --offline --legacy-peer-deps
fnm exec --using 22.22.3 -- npm run check
```

Si cualquier paso necesita red, detenerse y documentar el bloqueo. No editar el `package.json` o lockfile del piloto real. La verificación de interfaz en navegador, temas, teclado, contraste y movimiento reducido se registra aparte según el checklist de release.

## 5. Registrar y revisar

Registrar en el expediente:

- snapshot exacto del repositorio único y, si aplica, del consumidor y cualquier diff incluido;
- versiones de Node, Angular, Spartan, Tailwind y peers realmente probadas;
- nombres, versiones `0.0.0-local`, tamaño, SHA-512/SRI y lista de contenido de ambos tarballs;
- salida de cada comando, resultado de `npm run check` y evidencia visual/accesible aplicable;
- cambios de API/comportamiento, changelog, riesgos y avisos de seguridad conocidos.

Una persona revisora técnica evalúa el expediente contra [`../checklist-release.md`](../checklist-release.md). El expediente debe indicar explícitamente: **SemVer pendiente; nombre/disponibilidad no verificados en este paso; publicación no autorizada ni ejecutada**.
En la copia de esta lista para el expediente, dejar sin marcar los checks que exigen versión SemVer aprobada, nombre/disponibilidad, registro npm y autorización de publicar.

## Límites del procedimiento

- No ejecutar `npm view`, `npm version`, `semantic-release` ni `npm publish`.
- No cambiar la versión ni el peer `@bigso/tokens@0.0.0-local`.
- Este snapshot local no es candidato publicable. La disponibilidad del nombre, el artefacto/versión/destino y la autorización específica se revisan en el gate de publicación de ADR-0016.
