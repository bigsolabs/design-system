# Preparar y revisar un candidato de publicación

Este procedimiento convierte una revisión aprobada en tarballs SemVer que una persona revisora puede inspeccionar e instalar en un consumidor. **Preparar o aprobar el candidato no publica paquetes.** La publicación requiere autorización ejecutiva específica para los paquetes, versiones, artefactos/SRI y registro.

## Gates de entrada

No iniciar el empaquetado candidato hasta confirmar:

- Los ADR que afectan el contenido del candidato están aceptados e implementados. Para el piloto actual esto incluye resolver ADR-0021 y ADR-0022 antes de considerar Bigso UI listo.
- La auditoría y las listas de verificación aplicables no tienen bloqueos abiertos.
- Cada componente incluido tiene mantenedor registrado; los componentes promovidos cumplen ADR-0017.
- La persona responsable identifica el commit exacto de `bigso-design-system`, `@bigso/ui-angular` y `brand` que formarán el candidato. Los tres worktrees deben estar limpios y en revisiones compatibles. No construir desde cambios locales sin commit.
- Se propone una versión SemVer para cada paquete. El paquete de tokens y el peer de UI deben usar versiones compatibles; un candidato no puede conservar `0.0.0-local` como versión de paquete o peer.

Si un gate falla, registrar el motivo y detener la preparación. Las opciones ADR no se resuelven implícitamente durante la preparación del candidato.

## 1. Abrir el expediente

Crear una carpeta nueva para el candidato y tres worktrees limpios en las revisiones aprobadas. Registrar allí:

- identificador del candidato y fecha;
- versiones SemVer propuestas para `@bigso/tokens` y `@bigso/ui`;
- commit de cada repositorio y referencia a los ADR aceptados;
- versiones exactas de Node, Angular, Tailwind, Spartan, TypeScript y peers;
- persona responsable y persona revisora técnica, que debe ser distinta de quien preparó el artefacto cuando sea posible.

Las versiones propuestas se fijan únicamente dentro de los worktrees aislados para construir artefactos revisables. Registrarlas como **propuestas, no aprobadas para publicar**. La aprobación de la versión final sigue siendo un gate ejecutivo separado.

Ejemplo de preparación; sustituir las tres revisiones por los commits revisados:

```sh
CANDIDATE_DIR="$(mktemp -d /private/tmp/bigso-release.XXXXXX)"
DESIGN_SYSTEM_COMMIT="<commit-revisado>"
UI_COMMIT="<commit-revisado>"
CONSUMER_COMMIT="<commit-revisado>"
TOKENS_VERSION="<SemVer-propuesto>"
UI_VERSION="<SemVer-propuesto>"
mkdir -p "$CANDIDATE_DIR/tokens" "$CANDIDATE_DIR/ui"
git -C /Users/cmontes/BIGSO/brand/bigso-design-system worktree add --detach "$CANDIDATE_DIR/design-system" "$DESIGN_SYSTEM_COMMIT"
git -C /Users/cmontes/BIGSO/@bigso/ui-angular worktree add --detach "$CANDIDATE_DIR/ui-angular" "$UI_COMMIT"
git -C /Users/cmontes/BIGSO/mi-bigso-frontend worktree add --detach "$CANDIDATE_DIR/consumer-source" "$CONSUMER_COMMIT"
```

Reemplazar los marcadores entre `< >` antes de ejecutar. Usar versiones candidatas SemVer sin sufijo `-local`; escribirlas en un registro dentro del expediente. No ejecutar estos comandos si las revisiones fuente no están comprometidas y limpias. Las versiones de ejemplo/propuestas no son aprobaciones para publicar.

## 2. Preparar los paquetes en este orden

Preparar primero tokens, luego Bigso UI, porque la UI declara un peer obligatorio sobre tokens.

1. En el worktree `design-system`, sincronizar baseline, verificar y generar tokens, fijar la versión candidata del paquete de tokens, y revisar que el CSS se genere desde `brand`:

   ```sh
   cd "$CANDIDATE_DIR/design-system"
   fnm exec --using 22.22.3 -- npm run sync:baseline:check
   fnm exec --using 22.22.3 -- npm run tokens
   fnm exec --using 22.22.3 -- npm run tokens:check
   cd "$CANDIDATE_DIR/design-system/packages/tokens"
   fnm exec --using 22.22.3 -- npm pkg set "version=$TOKENS_VERSION"
   cd "$CANDIDATE_DIR/design-system"
   fnm exec --using 22.22.3 -- npm pack --json --cache "$CANDIDATE_DIR/npm-cache" ./packages/tokens --pack-destination "$CANDIDATE_DIR/tokens"
   ```

2. En el worktree `ui-angular`, fijar en `package.json` la versión candidata de UI y el peer exacto SemVer de tokens, regenerar lockfile offline, probar, compilar y empaquetar:

   ```sh
   cd "$CANDIDATE_DIR/ui-angular"
   fnm exec --using 22.22.3 -- npm pkg set "version=$UI_VERSION" "peerDependencies.@bigso/tokens=$TOKENS_VERSION"
   fnm exec --using 22.22.3 -- npm install --package-lock-only --offline --legacy-peer-deps
   fnm exec --using 22.22.3 -- npm ci --offline --legacy-peer-deps
   fnm exec --using 22.22.3 -- npm test
   fnm exec --using 22.22.3 -- npm run build
   fnm exec --using 22.22.3 -- npm pack --json --cache "$CANDIDATE_DIR/npm-cache" --pack-destination "$CANDIDATE_DIR/ui"
   ```

   `npm pkg set` y lockfile solo cambian el worktree candidato. No cambiar el worktree de desarrollo ni sustituir sus tarballs `0.0.0-local`.

3. Revisar los dos tarballs antes de instalarlos. Registrar el nombre, versión y contenido incluidos; comprobar que `@bigso/ui` declara el peer exacto de tokens y que `@bigso/tokens` exporta `@bigso/tokens/tokens.css`. Calcular ambos hashes:

   ```sh
   shasum -a 1 "$CANDIDATE_DIR"/tokens/*.tgz "$CANDIDATE_DIR"/ui/*.tgz
   shasum -a 512 "$CANDIDATE_DIR"/tokens/*.tgz "$CANDIDATE_DIR"/ui/*.tgz
   ```

   Registrar `filename` e `integrity` SHA-512/SRI de la salida JSON de `npm pack`, además de los hashes SHA-1 y SHA-512 independientes. Revisar el manifiesto con `tar -xOf <tarball> package/package.json` y el listado con `tar -tzf <tarball>`. No ejecutar `npm publish` ni un flujo automático de publicación.

Si el peer o los archivos no coinciden con la matriz y los ADR aceptados, descartar el candidato y corregir el worktree antes de repetir.

## 3. Verificar el consumidor real

Crear una copia limpia de `mi-bigso-frontend` en una carpeta temporal y sustituir allí las dependencias por los dos tarballs SemVer del expediente. Regenerar solo el lockfile de esa copia; comparar su `integrity` SHA-512 con los tarballs antes de instalar. Crear `consumer` excluyendo dependencias, salidas de build y metadatos Git:

```sh
mkdir -p "$CANDIDATE_DIR/consumer"
rsync -a --exclude=.git --exclude=node_modules --exclude=dist --exclude=.angular \
  "$CANDIDATE_DIR/consumer-source/" "$CANDIDATE_DIR/consumer/"
```

Luego ejecutar allí:

```sh
cd "$CANDIDATE_DIR/consumer"
fnm exec --using 22.22.3 -- npm install --package-lock-only --offline --save-exact \
  "$CANDIDATE_DIR"/tokens/*.tgz "$CANDIDATE_DIR"/ui/*.tgz
```

Ejecutar en esa copia:

```sh
npm ci --offline
npm run check
npm run test:e2e
npm audit
npm audit --omit=dev
```

Registrar el resultado de cada comando, versiones instaladas, ausencia de duplicados de tokens, hallazgos de seguridad por severidad y si afectan dependencias de producción o solo de desarrollo. `npm audit` consulta metadatos de seguridad del registro; si el entorno no dispone de red o un comando intenta resolver versiones distintas de las fijadas, no continuar silenciosamente: registrar la limitación y repetir en un entorno de verificación controlado. La instalación desde tarball debe probar los artefactos exactos del expediente, no una compilación distinta de `node_modules`.

## 4. Revisar el producto y los componentes

Completar y enlazar la evidencia exigida por las listas de verificación de UI y tokens:

- tokens en temas claro y oscuro, preferencia del sistema y precedencia de clases explícitas;
- componentes en ambos temas, estados normales/error/disabled/loading pertinentes, teclado, foco, nombres y estados ARIA, movimiento reducido y objetivos táctiles;
- contraste de texto y elementos gráficos con los valores computados del artefacto candidato;
- flujo real del piloto con datos de prueba, incluyendo rutas migradas y responsive;
- comportamiento de API y migración, compatibilidad exacta del consumidor, y changelogs de los paquetes.

Una prueba automatizada o una inspección estática no reemplaza la evidencia visual/interactiva que pide el checklist. No afirmar conformidad de combinaciones no revisadas.

## 5. Revisión técnica y resolución

La persona revisora técnica compara el expediente con [`../checklist-release.md`](../checklist-release.md) y [`../checklist-release-tokens.md`](../checklist-release-tokens.md), verifica que el SRI corresponda a los artefactos instalados y deja una conclusión explícita: aprobado, rechazado o aprobado con bloqueos enumerados. El responsable corrige los bloqueos y solicita revisión del nuevo artefacto; no se reutiliza una aprobación para otro SRI.

La revisión técnica no autoriza publicación. Antes de publicar, el usuario debe aprobar explícitamente, para cada paquete, la versión SemVer, el SRI/artefacto, el registro/destino y la acción. Justo antes de ese paso se consulta de nuevo la disponibilidad del nombre y se registra la salida; una consulta previa no reserva el nombre. Si no hay aprobación concreta, el candidato permanece privado.

## 6. Publicación: paso separado y condicionado

Este procedimiento termina con el candidato revisado. Solo después de la autorización ejecutiva específica puede una persona publicar manualmente en el registro aprobado. Publicar tokens antes de UI, usar acceso con permisos mínimos, verificar que el registro muestre exactamente el paquete y la versión aprobados y registrar URL/SRI/fecha. Si los metadatos o el artefacto difieren, detener la secuencia y escalar; no publicar el siguiente paquete. La deprecación de `@bigso/ui-angular` queda fuera de este flujo y requiere autorización separada.

## Expediente mínimo

- ADRs aplicables aceptados y listas de verificación de UI/tokens completas;
- commits, versiones, matriz y aprobaciones de mantenedores;
- comandos y logs de build, pruebas, instalación de tarball y consumidor;
- nombre, versión, tamaño, contenido y SHA-512/SRI de cada tarball;
- evidencia visual y accesible con tema, viewport, estados y entorno registrados;
- changelogs, notas de migración, resultado de revisión técnica y decisión ejecutiva de publicación;
- si se publica, destino, fecha, identidad de paquete publicada y verificación posterior.
