# ADR-0016: Versiones, distribución y releases

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0004, ADR-0006, ADR-0008, ADR-0014, ADR-0015

## Contexto

El nombre `@bigso/ui` y el consumo desde tarball local están aceptados para el piloto (ADR-0004). Durante la primera integración, el artefacto de prueba tuvo versión `1.0.1`; tras aprobar ADR-0018, los tarballs de integración del par usan `0.0.0-local`. Ninguna de esas versiones locales se publicó ni constituye promesa de estabilidad. La consulta pública previa no reserva el nombre `@bigso/ui`.

## Decisión

- Aplicar SemVer a las versiones que se distribuyan: cambios incompatibles en major, adiciones compatibles en minor y correcciones compatibles en patch. Documentar cambios y migración cuando corresponda.
- Elegir y aprobar la versión inicial en el gate de la primera publicación. `0.0.0-local` identifica los tarballs de integración actuales y no fija la versión pública inicial.
- Cada release requiere build del paquete y de un consumidor, evidencia de API/comportamiento, estilos y temas, accesibilidad aplicable, actualización de changelog y revisión técnica.
- Mantener el consumo local desde tarball hasta completar el checklist y recibir autorización específica para publicar.
- No deprecar ni retirar `@bigso/ui-angular@1.0.1` automáticamente. Una deprecación o migración de otros consumidores requiere una decisión y autorización propias.
- La primera publicación debe tener aprobación ejecutiva específica para el paquete, registro, versión y alcance de consumidores.
- Las publicaciones npm desde GitHub Actions usarán **npm Trusted Publishing (OIDC)**. No se guardará un token npm de escritura de larga duración en GitHub Actions.
- Se configurará un trusted publisher independiente en npm para cada paquete, vinculado a la organización `bigsolabs`, el repositorio `design-system` y el workflow de publicación aprobado. Si el workflow usa un GitHub Environment, su nombre debe coincidir exactamente con el registrado en npm.
- El primer release de cada paquete será un bootstrap manual desde el tarball revisado, sujeto a la aprobación ejecutiva específica de este ADR. Las releases posteriores usarán Trusted Publishing.
- El job de publicación usará un runner alojado por GitHub, permiso `id-token: write` y npm CLI 11.5.1 o posterior. El repositorio y paquete públicos permitirán provenance automático de npm.
- La configuración trusted publisher se creará al preparar la primera release OIDC posterior al bootstrap manual, no con mucha anticipación: npm exige que el primer publish exitoso ocurra dentro de los dos días siguientes a crearla; para corregir una asociación equivocada hay que eliminarla y crear otra.
- Antes de publicar, cada `package.json` debe identificar el repositorio canónico `https://github.com/bigsolabs/design-system`. `@bigso/ui` ya lo declara; falta incorporarlo a `@bigso/tokens`.
- Usar Trusted Publishing no autoriza una publicación. Siguen vigentes el checklist, la revisión de los artefactos/SRI y la autorización ejecutiva específica de este ADR.

## Alternativas

1. **SemVer y releases manuales con checklist automatizable.** Recomendado para el inicio: reglas simples con revisión técnica y gate ejecutivo de publicación.
2. **Automatizar releases desde el inicio.** Reduce pasos manuales, pero no resuelve quién autoriza publicación ni qué registro se usará.
3. **Versionado sin SemVer.** Puede parecer más simple, pero dificulta comunicar cambios y planear actualizaciones de consumidores.

El usuario aceptó SemVer, el checklist y npm público como canal objetivo el 2026-12-06. Esta aceptación no autoriza la primera publicación; el nombre debe verificarse nuevamente y el usuario debe aprobar de forma específica paquete, artefacto, versión y destino.

## Aprobación ejecutiva

- **Política aceptada:** SemVer y checklist de evidencia.
- **Canal objetivo aceptado:** npm público.
- **Gate de publicación:** la primera publicación y cualquier deprecación requieren autorización ejecutiva específica para la acción concreta.
- **Autenticación de publicación aceptada:** Trusted Publishing de npm mediante OIDC desde el workflow aprobado de GitHub Actions, con provenance y sin secreto npm de escritura persistente.
- **Bootstrap aceptado:** cada paquete tendrá una primera versión publicada manualmente desde el artefacto y SRI aprobados; Trusted Publishing se activará para una release posterior preparada para completarse dentro del plazo de npm.

## Consecuencias si se acepta

- `0.0.0-local` sigue siendo solo la versión de los tarballs locales de prueba hasta que exista un release aprobado.
- La versión inicial pública permanece sin decidir hasta preparar el primer release candidato.
- Se establece una barrera reproducible de calidad antes de cada distribución.
- Los consumidores actuales del paquete anterior permanecen intactos hasta que se autorice una transición.



## Revisión de implementación — 2026-12-07

La auditoría detectó que `@bigso/ui-angular/.github/workflows/pipeline.yml` invocaba `semantic-release` automáticamente en cada push a `main`, en contradicción con el gate ejecutivo de este ADR. Se retiró ese job y los permisos de escritura del workflow; ahora CI valida commits, pruebas y build, sin credenciales npm ni publicación. `release.config.mjs` permanece como configuración heredada, pero ya no se ejecuta desde CI. El procedimiento manual para preparar y revisar un candidato está en [`docs/procedimientos/preparar-release-candidato.md`](../procedimientos/preparar-release-candidato.md); termina antes de publicar y exige que el SRI revisado coincida con el artefacto autorizado. El peer `@bigso/tokens` sigue fijado a `0.0.0-local`; debe sustituirse en árboles de trabajo candidatos por versiones SemVer compatibles. Ningún paquete se publicó.
