# Cierre local de Blocks — 2026-12-12

- **Resultado:** 12 Blocks implementados y expuestos en el candidato local `@bigso/ui@0.0.0-local`; 12 ejemplos principales están disponibles en el runbook del mismo repositorio.
- **Responsable:** Carlos Montes.
- **Decisión:** ADR-0037. Inventario congelado en [Catálogo de Blocks](../catalogo-blocks.md); contratos en [Contratos públicos de Blocks](../blocks-api.md).
- **Vista de revisión:** [http://127.0.0.1:47005/?demo=blocks](http://127.0.0.1:47005/?demo=blocks). La vista usa datos ficticios y acciones locales.

## Artefacto y compilación

| Verificación | Resultado |
|---|---|
| Bigso UI, build de biblioteca en Node 22.22.3 | **Pasó.** `ng-packagr` produjo `dist`. Conserva dos advertencias existentes de condiciones de exportación para `.` en `package.json`; no impiden compilar. |
| Paquete candidato | `artifacts/bigso-ui-0.0.0-local.tgz`, sin publicar. SHA512 actual: `sha512-rcn+busm917XsNHfGq+JIm4WzUFpJMwzIXY5Yv/eqX9rlP3AWha2dGIpwfXSPeKtqHDv+na3iRADGcszdScCBA==`. |
| Consumidor del runbook, `npm ci` en Node 22.22.3 | **Pasó.** 329 paquetes añadidos, 336 auditados, 0 vulnerabilidades. |
| Consumidor del runbook, `ng build` de producción en Node 22.22.3 | **Pasó.** Salida `apps/p0-demo/dist/admin-starter`. |
| Lockfile | Referencia el tarball local actualizado y coincide con el SHA512 anterior. |

El baseline de runtime es Node 22.22.3. Una ejecución inicial con el Node global 22.17 produjo advertencias `EBADENGINE`; las instalaciones y compilaciones finales se repitieron con el runtime fijado.

## Revisión visual y accesibilidad

- Revisada en claro y oscuro a **375 × 812** y **1440 × 900**. En los anchos revisados no aparece scroll horizontal; el panel de tabla conserva su scroll local y nombre accesible.
- Lighthouse 13.6.0, auditoría de accesibilidad impulsada por **axe-core 4.14.0**: **100/100** en móvil claro y escritorio oscuro. 42 auditorías pasan. La única auditoría fallida es SEO `meta-description`, no una auditoría de accesibilidad y fuera del objetivo de Blocks.
- Verificación manual: un solo `h1` de página, IDs no duplicados, cuatro formularios con nombres distintos y controles nativos etiquetados; foco de teclado visible al recorrer con Tab.
- Interacciones comprobadas: escribir búsqueda y cambiar filtro sin perder el texto pendiente, enviar búsqueda sin coincidencias, limpiar filtros, estados de error de métricas y gráfica, y emisión de intención para conectar integración. El formulario de acceso emite el evento de envío del host y marca estado `submitting` con `aria-busy`.

## Trazabilidad y límites

- Bigso `brand`/YAML es la norma de color y fundamentos; Spartan 1.11.2 aporta Brain/Helm/Luma y las APIs disponibles; PatternFly, Carbon, TailAdmin, shadcn/ui y Preline aportan únicamente los patrones indicados en el catálogo.
- BL-01, BL-04 y BL-05 reutilizan contratos P0; sus cambios de API son aditivos opcionales o envolturas. Los restantes bloques están exportados desde `public-api.ts`.
- La ruta `?demo=clients` se conserva. No se migró `mi-bigso-frontend`, no se publicó paquete, no se añadió backend/auth real y no se implementaron Layouts.
- Esta evidencia acredita el cierre local de Blocks en el candidato. Publicación, adopción por piloto y declaración de estabilidad siguen fuera de esta fase.

## Alineación visual Luma — 2026-12-12

Se revisó una inconsistencia reportada en radios de campos y tarjetas. Los inputs manuales de BL-04, BL-06 y BL-10 tenían `rounded-md` (8 px) y las superficies usaban `rounded-lg` (10 px), mientras Luma Spartan define `HlmInput`/`HlmSelect` con `rounded-3xl` (22 px) y `HlmCard` con `rounded-4xl` (26 px). Se cambiaron los ejemplos de inputs a `HlmInput` y todas las superficies de Blocks a `HlmCard`; no se añadieron radios CSS propios.

Verificación final del candidato con Node 22.22.3: build de biblioteca y build de producción del consumidor completados; `npm ci --ignore-scripts` añadió 329 paquetes, auditó 336 y reportó cero vulnerabilidades. En el DOM de `/?demo=blocks`: 10 inputs, cero inputs sin directiva `hlmInput`, todos con radio calculado 22 px; 26 superficies `hlmCard`, todas con radio calculado 26 px. Los botones e icon tiles mantienen sus propios tokens Luma. No se repitió Lighthouse/axe en este ajuste de radios.

## Segunda tanda ADR-0038 — 2026-12-12

BL-13 a BL-17 están en la [API de Blocks](../blocks-api.md#segunda-tanda-aprobada--bl-13-a-bl-17) y el runbook `/?demo=blocks` muestra 17 elementos. En Node 22.22.3 se ejecutó `npm ci --ignore-scripts` (329 paquetes instalados, 336 auditados, cero vulnerabilidades) y `npm run build` de producción, ambos exitosos.

Revisión manual en claro a 375×812 y oscuro a 1440×900: sin desbordamiento horizontal del documento (`scrollWidth` igual al ancho del viewport); selector único/múltiple, filas de adjuntos a todo el ancho, rango de fechas `es-CO`, pasos y burbujas de conversación visibles. BL-13 labels asociados a los inputs internos; BL-16, al avanzar, enfoca el heading del paso activo. El botón Spartan “Adjuntar archivo” abre el input nativo oculto. axe y VoiceOver no se repitieron en esta tanda.
