# Lista de verificación de distribución de Bigso UI

Aplicar esta lista a cada candidato de distribución. El artefacto puede construirse y revisarse sin publicarse. La publicación requiere autorización ejecutiva específica (ADR-0016).

- [ ] El responsable de cada componente incluido está identificado.
- [ ] El Responsable del sistema de diseño está asignado para coordinar la distribución.
- [ ] Una persona revisora técnica identificada aprobó la evidencia del candidato.
- [ ] Se registra el cambio de API y comportamiento; todo cambio incompatible incluye instrucciones de migración.
- [ ] Build del paquete y de un consumidor completados desde el artefacto empaquetado.
- [ ] La matriz de compatibilidad refleja las versiones exactas verificadas.
- [ ] Auditoría de dependencias del paquete y consumidor ejecutada; severidades, alcance productivo/dev y disposición de cada hallazgo quedan documentados.
- [ ] Tokens y componentes compartidos se verifican en claro y oscuro; no se exige dark mode global a cada producto.
- [ ] Evidencia de accesibilidad aplicable: teclado, foco, ARIA, movimiento reducido y objetivos táctiles.
- [ ] Historial de cambios actualizado y versión SemVer revisada.
- [ ] Versión inicial o siguiente del paquete aprobada para este candidato.
- [ ] Avisos de correcciones relevantes para componentes copiados actualizados.
- [ ] Registro npm y disponibilidad del nombre verificados de nuevo.
- [ ] Aprobación ejecutiva específica obtenida para publicar este artefacto, versión y destino.

La aprobación de la política general no marca las verificaciones de autorización ni ejecuta una publicación.

## Alcance de pruebas del paquete

`npm test` ejecuta las pruebas propias de Bigso UI. Los tests ubicados bajo `projects/ui-angular/src/lib/spartan/` provienen de Spartan y requieren su harness de Analog/Nx/Playwright; no forman parte del comando del paquete. El build de `@bigso/ui` compila el código Spartan empaquetado, y la verificación del candidato debe incluir un build limpio del consumidor desde los tarballs reales.

## Estado del flujo — 2026-12-07

El workflow de `@bigso/ui-angular` ya no publica en cada push a `main`; valida Conventional Commits, pruebas y build con permisos de solo lectura. Hay un [procedimiento para paquetes de verificación local](procedimientos/paquete-de-verificacion-local.md) y un [procedimiento para preparar/revisar un candidato de publicación](procedimientos/preparar-release-candidato.md); ambos separan la verificación de cualquier publicación. En la auditoría de registro npm del 2026-12-07, el árbol de desarrollo/build de `@bigso/ui-angular` reportó 57 vulnerabilidades (32 moderadas, 21 altas, 4 críticas); `npm audit --omit=dev` reportó cero. Vitest 2.1.9 figura como crítico y npm sugiere 5.1.2 (major); `@semantic-release/npm` figura alto y npm sugiere 13.2.0 (major). También hay un hallazgo moderado en `semantic-release`; revisar compatibilidad del conjunto antes de actualizar. El árbol del piloto reportó 11 vulnerabilidades de desarrollo (6 bajas, 3 moderadas, 2 altas), cero de producción; el hallazgo alto directo de `@spartan-ng/cli@1.10.0` pasa por `ts-morph/zod` y npm no ofrece arreglo. La CLI se conserva como parte del baseline aprobado, pero el hallazgo sigue pendiente de disposición para un candidato. No ejecutar actualizaciones major ni aceptar excepciones de riesgo como parte del proceso automático. Antes de proponer un candidato, clasificar/remediar estos hallazgos y volver a auditar. No publicar mientras el peer `@bigso/tokens` permanezca en `0.0.0-local`; el usuario debe aprobar paquete, versión, artefacto/SRI y destino concretos.
