# Preparar y revisar un candidato de publicación

Este procedimiento se ejecuta desde el repositorio único `bigso-design-system`. Preparar un candidato no publica paquetes. La publicación requiere autorización ejecutiva específica para paquetes, versiones, artefactos/SRI y registro. No iniciar este procedimiento mientras versión o publicación estén diferidas.

## Gates de entrada

- ADRs que afectan el contenido aceptados e implementados; listas de verificación sin bloqueos.
- Componentes incluidos con responsables y mantenimiento documentado.
- Rama y commit limpios del repositorio único; consumidor de prueba identificado si se requiere validar instalación.
- Versiones SemVer propuestas para tokens y UI compatibles entre sí. Las versiones `0.0.0-local` solo sirven para integración local.

Si un gate falla, documentar el bloqueo y detener la preparación.

## 1. Abrir expediente aislado

Registrar fecha, rama/commit, ADRs aplicables, versiones propuestas, baseline exacto (Node, Angular, Tailwind, Spartan, TypeScript y peers), persona responsable y persona revisora técnica. La revisión debe corresponder a los artefactos exactos; una revisión anterior no cubre otro SRI.

```sh
CANDIDATE_DIR="$(mktemp -d /private/tmp/bigso-release.XXXXXX)"
DESIGN_SYSTEM_COMMIT="<commit-revisado>"
TOKENS_VERSION="<SemVer-propuesto>"
UI_VERSION="<SemVer-propuesto>"
mkdir -p "$CANDIDATE_DIR/tokens" "$CANDIDATE_DIR/ui"
git -C /Users/cmontes/BIGSO/brand/bigso-design-system worktree add --detach \
  "$CANDIDATE_DIR/design-system" "$DESIGN_SYSTEM_COMMIT"
```

Las versiones fijadas en el worktree son propuestas, no autorización de publicar.

## 2. Construir tokens y UI

```sh
cd "$CANDIDATE_DIR/design-system"
fnm exec --using 22.22.3 -- npm run sync:baseline:check
fnm exec --using 22.22.3 -- npm run tokens
fnm exec --using 22.22.3 -- npm run tokens:check
cd "$CANDIDATE_DIR/design-system/packages/tokens"
fnm exec --using 22.22.3 -- npm pkg set "version=$TOKENS_VERSION"
cd "$CANDIDATE_DIR/design-system"
fnm exec --using 22.22.3 -- npm pack --json ./packages/tokens \
  --pack-destination "$CANDIDATE_DIR/tokens"

cd "$CANDIDATE_DIR/design-system/packages/ui-angular"
fnm exec --using 22.22.3 -- npm pkg set "version=$UI_VERSION" \
  "peerDependencies.@bigso/tokens=$TOKENS_VERSION"
fnm exec --using 22.22.3 -- npm install --package-lock-only --offline --legacy-peer-deps
fnm exec --using 22.22.3 -- npm ci --offline --legacy-peer-deps
fnm exec --using 22.22.3 -- npm test
fnm exec --using 22.22.3 -- npm run build
cd "$CANDIDATE_DIR/design-system"
fnm exec --using 22.22.3 -- npm pack --json ./packages/ui-angular/dist \
  --pack-destination "$CANDIDATE_DIR/ui"
```

La instalación local de tokens durante el build debe resolver desde `../tokens`; el peer SemVer candidato solo se fija en el worktree aislado. No modificar los paquetes del checkout de trabajo.

## 3. Inspeccionar artefactos

Para cada tarball, registrar nombre, versión, tamaño, contenido, SHA-1 y SHA-512/SRI. Inspeccionar el manifiesto y confirmar que UI declara el peer exacto de tokens y que tokens exporta `@bigso/tokens/tokens.css` y `@bigso/tokens/spartan-bigso.css`.

```sh
shasum -a 1 "$CANDIDATE_DIR"/tokens/*.tgz "$CANDIDATE_DIR"/ui/*.tgz
shasum -a 512 "$CANDIDATE_DIR"/tokens/*.tgz "$CANDIDATE_DIR"/ui/*.tgz
tar -tzf <tarball>
tar -xOf <tarball> package/package.json
```

## 4. Verificar el consumidor

Si el gate de compatibilidad lo requiere, crear una copia temporal limpia del consumidor y sustituir sus dependencias únicamente allí por los dos tarballs del expediente. Verificar que el SRI del lockfile corresponda a los artefactos y ejecutar `npm ci`, `npm run check` y las pruebas funcionales definidas para ese consumidor. Registrar versiones, comandos, salidas y límites de cobertura. No modificar el piloto real.

## 5. Revisión y publicación separada

Una persona revisora técnica verifica checklist, contenido, SRI, build y consumidor; concluye aprobado, rechazado o aprobado con bloqueos. La autorización general de npm público como canal no autoriza publicar. Antes de publicar, consultar disponibilidad del nombre y obtener aprobación explícita para cada paquete, versión, SRI y registro. Sin esa aprobación, los artefactos permanecen locales.

## Versión independiente con Semantic Release

Los paquetes usan Semantic Release con `semantic-release-monorepo` para calcular versiones independientes. La integración filtra commits por archivos dentro del directorio de cada paquete. Si un cambio en `inputs/`, `tools/` u otra fuente compartida altera un paquete, el mismo cambio debe dejar una marca trazable dentro del directorio de cada paquete afectado; de lo contrario, no se atribuirá a ese paquete.

Los comandos de revisión no publican:

```sh
npm run release:tokens:dry-run
npm run release:ui:dry-run
```

El bootstrap manual sigue este procedimiento. Después de publicar y aprobar cada paquete, crear su etiqueta inicial con el nombre y la versión exactos. El workflow OIDC posterior no se habilitará hasta definir cómo conserva la revisión de artefacto/SRI que exige ADR-0016.

El bootstrap inicial se publicó el 2026-12-18: `@bigso/tokens@0.1.0` y `@bigso/ui@0.1.0`. Los manifiestos fuente están sincronizados con `0.1.0`. Sus SRI y evidencia están registrados en ADR-0016. El Trusted Publisher y el workflow OIDC aún no están configurados.
