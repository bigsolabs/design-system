# Propuesta para revisar `body-muted`

**Estado:** aprobada y aplicada a `brand` el 2026-12-06; instalada localmente en `mi-bigso-frontend` el 2026-12-07. No se instaló en otros productos ni se publicó.
**Base:** aprobación ejecutiva registrada en ADR-0019.

## Valores aprobados

| Tema | Valor previo | Valor aprobado en `brand` | Contraste mínimo medido en superficies opacas del contrato | Referencia `body` |
|---|---|---|---:|---:|
| Claro | `hsl(215 20.2% 65.1%)` | `hsl(215 20.2% 42%)` | 5.4699:1 | 7.2385:1 |
| Oscuro | `hsl(215.4 16.3% 46.9%)` | `hsl(215.4 16.3% 62%)` | 5.1959:1 | 5.6963:1 en superficie elevada |

Los candidatos superan 4.5:1 en las superficies opacas enumeradas en ADR-0019 y conservan menor contraste que `body`. No prueban todos los usos posibles: en particular, fondos translúcidos/glass y composiciones definidas por cada producto necesitan revisar sus fondos efectivos.

## Diff aplicado en la fuente normativa

En `/Users/cmontes/BIGSO/brand/bigso-corporate-design-system.contract.yaml`:

```diff
-  body-muted: hsl(215 20.2% 65.1%)
+  body-muted: hsl(215 20.2% 42%)
-  body-muted: hsl(215.4 16.3% 46.9%)
+  body-muted: hsl(215.4 16.3% 62%)
```

La misma definición está sincronizada en `bigso-corporate-design-system.md`. El cambio conserva la identidad del alias `--color-text-tertiary`. Los artefactos `inputs/baseline/`, `theme.css` y `dist/tokens.css` se regeneraron desde el contrato. El tarball aprobado se guardó en `dist/adr-0019-body-muted/` y se instaló localmente en el piloto; el artefacto previo se conserva para rollback. No se publicó.

## Usos e impacto conocidos

- En el contrato, `body-muted` alimenta placeholders activos, texto legal y estado vacío de tabla, además de controles deshabilitados. El alias `--color-text-tertiary` conserva el mismo rol textual.
- `mi-bigso-frontend` usa el token en pistas de formulario, notas de seguridad, textos legales y encabezados de tabla. Su lockfile ahora fija el tarball actualizado conforme a ADR-0019.
- `connect-frontend` tiene colores equivalentes propios en varias descripciones, estados vacíos, métricas, metadatos y controles. Esos valores no son una copia sincronizada de este paquete; el ADR no autoriza cambiar ese producto.
- El cambio es visualmente observable y, bajo ADR-0018, correspondería a un cambio mayor al publicar `@bigso/tokens`. No hay publicación autorizada ni versión inicial elegida.

## Verificación y siguientes pasos

1. Completado: sincronización de los 10 archivos fuente y `tokens:check` pasan; `theme.css` y ambos CSS de tokens contienen los valores aprobados.
2. Completado: se generó el tarball local aprobado. SHA-1 `a4384a12cd5eaf04244a5278ccf5dc56cc975202`; su integridad queda en `docs/verificaciones/piloto-local.md`.
3. Pendiente: revisar visualmente los usos glass/translúcidos con sus fondos reales antes de declarar cobertura para esos contextos.
4. Completado para el piloto: adoptar localmente el tarball aprobado. La migración de otros productos y cualquier futuro release se deciden por separado.

El cambio normativo y los artefactos derivados del sistema de diseño están autorizados e implementados. Esta decisión no actualiza automáticamente copias o lockfiles de consumidores y no constituye autorización de publicación.
