# Integración del candidato P0 en Bigso UI

Fecha: 11 de diciembre de 2026, Bogotá. El candidato se aplicó en `/Users/cmontes/BIGSO/@bigso/ui-angular`, sobre el HEAD `dc107a78cb4921a5cd8a550b341e7ee90d8c987c` y los cambios locales preexistentes. Antes de aplicar, se verificaron los SHA-256 de los 117 archivos afectados y `git apply --check`. No se hizo reset, stash, commit, publicación ni migración del piloto. [Patch aplicado](integracion-p0/candidato.patch) · [manifiesto](integracion-p0/cambios.json).

## Instalación y distribución local

El contrato peer de `@bigso/tokens` se conserva en `0.0.0-local`. La biblioteca lo obtiene para desarrollo desde un tarball local, generado desde `bigso-design-system` por `scripts/preparar-artefactos-p0.mjs tokens`; `@angular/forms` y `@angular/platform-browser` de desarrollo usan 22.3.0. La guía del ejemplo detalla los pasos y la variable `BIGSO_DESIGN_SYSTEM_DIR`.

Una copia limpia del resultado integrado generó tokens, ejecutó `npm ci --ignore-scripts` estricto sin `--force` ni `--legacy-peer-deps`, pasó 43 pruebas, compiló y empaquetó UI; el ejemplo instaló con `npm ci --ignore-scripts` y compiló desde los tarballs generados. [Logs](integracion-p0/evidencia-final/). Esto acredita el entorno y la combinación probados, no publicación ni compatibilidad universal.

## Compatibilidad con usos actuales

En una copia aislada de `mi-bigso-frontend` se instalaron los tarballs locales y se fijaron las versiones Angular a 22.3.0 en esa copia; `npm run check` pasó con la versión previa a restaurar el nombre accesible del perfil. Con el artefacto definitivo se ejecutaron en Chromium tres pruebas: nombre del menú de perfil, cambio de tenant y edición de rol que lee `roleName.value`; las tres pasaron. TextField y Checkbox conservan su comportamiento anterior; el menú conserva el nombre accesible original. Una ejecución exploratoria con el candidato anterior también pasó las referencias de acceso y tablas, pero falló una expectativa de geometría Maia y el perfil; la primera debe revisarse para Luma y la segunda se corrigió. No se afirma que todas las vistas, integraciones reales o consumidores externos sean compatibles.

## Tabla y pendientes de cierre

Se refinó la tabla P0 con superficie de tarjeta, separadores suaves, cabecera discreta y filas más compactas, conservando tabla semántica y desplazamiento horizontal. Ocho recorridos CRUD con el cambio de tabla pasaron en claro y oscuro a 375, 768, 1024 y 1440 px. [Escritorio claro](integracion-p0/evidencia-final/tabla-clara.png) · [móvil oscuro](integracion-p0/evidencia-final/tabla-oscura-movil.png). Las capturas y los ocho recorridos preceden a la restauración del perfil; no acreditan el paquete definitivo completo.

P0 **no está cerrado**: faltan revisión visual de Carlos, VoiceOver, repetir axe/contraste/foco y recorridos completos sobre el artefacto definitivo (la restauración del nombre del perfil puede reabrir el hallazgo de coincidencia entre etiqueta visible y nombre accesible), catálogo exhaustivo y gate de agente con trazabilidad completa. El contrato de edición y la accesibilidad deben resolverse juntos sin declarar una regresión aceptada. No hay autorización para publicar ni migrar el piloto.

## Actualización del 12 de diciembre

Las correcciones de la tabla y del perfil se integraron posteriormente y se verificaron en el [artefacto final](tabla-luma-p0/README.md). Este registro histórico conserva los resultados anteriores; no acredita por sí solo el cierre del P0.


## Estado de cierre

El cierre de G0–G5 del P0 consta en la [hoja de ruta](../roadmap.md). La integración candidata local queda verificada; este documento no autoriza publicación ni migración del piloto.
