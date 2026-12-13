# ADR-0019: Contraste de los tokens de texto atenuado

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0003, ADR-0009, ADR-0013, ADR-0014, ADR-0018

## Contexto

El contrato canónico de `brand` establece `accessibility.contrast.text_normal` en `≥ 4.5:1` (línea 928). Sin embargo, `colors.body-muted` genera `--color-text-tertiary`, un token semánticamente destinado a texto, con pares que no alcanzan ese umbral. Cálculo WCAG 2.x desde los valores HSL actuales:

| Tema y superficie | Primer plano `body-muted` | Fondo | Contraste aproximado |
|---|---|---|---:|
| Claro, `surface` | `hsl(215 20.2% 65.1%)` | blanco | ≈2.6:1 |
| Claro, `surface-canvas` | `hsl(215 20.2% 65.1%)` | `hsl(210 40% 98%)` | ≈2.5:1 |
| Oscuro, `surface` | `hsl(215.4 16.3% 46.9%)` | `hsl(228.6 84% 4.9%)` | ≈4.3:1 |
| Oscuro, `surface-canvas` | `hsl(215.4 16.3% 46.9%)` | `hsl(222.2 47.4% 11.2%)` | ≈3.8:1 |
| Oscuro, `surface-raised` | `hsl(215.4 16.3% 46.9%)` | `hsl(217.2 32.6% 17.5%)` | ≈3.1:1 |

El contrato reutiliza `body-muted` para placeholders y para texto de controles deshabilitados. El texto de controles inactivos está exceptuado del contraste mínimo de texto en WCAG; un placeholder visible en un control activo sí debe ser legible. El alias general `--color-text-tertiary` no restringe su uso a estados inactivos. La biblioteca de piloto ya evita `body-muted` en su texto secundario y usa `color-body`, pero otros consumidores pueden usar el alias generado.

La definición del propio contrato asigna `body-muted` a texto potencialmente activo en `input-default.placeholder_color`, `footer-legal.textColor` y `table-empty.textColor`, además de `input-disabled`, `tab-item-disabled` y `select-default.disabled`. Por tanto, restringir el valor actual solo a estados exentos exigiría separar la asignación de los tres usos activos y cambiar el alias terciario.

Un inventario local de solo lectura encontró usos adicionales en `mi-bigso-frontend`: `--text-hint`, `.field-hint`, notas de seguridad, pie legal y encabezados de tablas usan `--color-body-muted`. `connect-frontend` mantiene sus propios valores equivalentes (`#94a3b8` en claro y `#64748b` en oscuro) y aplica `text-body-muted` en descripciones, estados vacíos, métricas, metadatos y controles; su hoja de estilos también usa el token para placeholders y controles deshabilitados. Estas aplicaciones no se actualizan automáticamente desde `brand`; el hallazgo identifica impacto potencial y no autoriza cambios en ellas.

La fuente normativa es `brand` (ADR-0003). No corresponde corregir esta diferencia mediante overrides locales en Bigso Design System o en un producto.

## Criterios de decisión

- Cumplir el umbral del contrato para texto normal en los pares de superficie que el propio contrato define.
- Conservar una jerarquía de texto atenuado útil, en lo posible.
- Mantener valores, documentación, CSS y copias derivadas sincronizados desde `brand`.
- Evitar afirmar conformidad universal del consumidor: cada producto sigue siendo responsable de sus combinaciones de foreground/background.

## Opciones consideradas

### Ajustar los valores canónicos de `body-muted`

Cambiar los valores claro y oscuro en el contrato y en las representaciones derivadas para que `--color-text-tertiary` supere 4.5:1 en las superficies aprobadas. Mantiene el token y su semántica de texto. Puede alterar visiblemente el contraste y jerarquía en productos que ya lo consumen; exige migrar sus copias derivadas.

### Restringir `body-muted` a usos exentos y usar `body` para texto legible

Mantener el valor actual bajo un rol limitado a adornos y estados inactivos; retirar su uso en placeholders activos. Crear o reasignar un token legible para texto secundario y vincular `--color-text-tertiary` a ese token. Reduce cambios de valor para los usos exentos, pero exige separar roles/tokens, migrar usos y cambiar el valor del alias terciario.

### Mantener valores y aclarar una excepción al contrato

Conserva la apariencia actual, pero requiere precisar qué superficies o usos quedan fuera del umbral general de texto normal. No se recomienda mientras el alias siga disponible para texto legible de uso general.

## Decisión

Se recomienda ajustar `body-muted` en la fuente normativa y conservar su función de texto secundario. La propuesta evaluó `hsl(215 20.2% 42%)` en claro y `hsl(215.4 16.3% 62%)` en oscuro: contraste mínimo aproximado 5.4699:1 en las superficies opacas claras listadas y 5.1959:1 en las oscuras; mantienen menor contraste que `body` en las mismas superficies (7.2385:1 en claro y 5.6963:1 en la superficie elevada oscura). El inventario local encontró además usos de texto activo y productos que mantienen copias propias. Los fondos translúcidos requieren verificar la composición real. No se afirma que estos valores garanticen todos los pares posibles de cada producto.

El usuario aprobó (2026-12-06) los valores exactos `hsl(215 20.2% 42%)` para claro y `hsl(215.4 16.3% 62%)` para oscuro. Se aplicaron en el contrato normativo `brand`, su guía de marca y prompt de agentes; los artefactos derivados `theme.css`, baseline y CSS del paquete de tokens se regeneran desde esa fuente. Se conserva `--color-text-tertiary` como alias textual. No se cambia el tema global ni otros tokens. El addendum registra la aprobación posterior de adopción local en el piloto; otros productos requieren su propio proceso.

## Aprobación ejecutiva y alcance aplicado

- **Aprobado (2026-12-06):** valores claro `hsl(215 20.2% 42%)` y oscuro `hsl(215.4 16.3% 62%)`.
- **Implementado (2026-12-06):** se actualizaron las fuentes normativas y se regeneraron los artefactos derivados del sistema de diseño.
- **Fuera de alcance original:** instalar el nuevo tarball en productos, actualizar productos con copias, publicar o declarar conformidad sobre fondos translúcidos no evaluados. La aprobación posterior del usuario para el piloto se registra en el addendum.

### Addendum de adopción local

- **Aprobado por el usuario (2026-12-07):** adoptar el tarball con los valores aprobados en `mi-bigso-frontend`.
- **Implementado (2026-12-07):** el manifiesto y lockfile del piloto resuelven `dist/adr-0019-body-muted/bigso-tokens-0.0.0-local.tgz` con el SRI `sha512-m2KAlf97N6AgZl/KuHhPtB4oLPNAV1KibzaeFYNqF4oIU0RGVHg3Xnl/Pmz1IhcBS+/dTc/pITaqwjGqTcy4pw==`. `typecheck` y el build de producción pasaron; la matriz registra la combinación exacta. No se actualizan otros productos ni se publica el paquete.

## Consecuencias

- La jerarquía de texto secundario tendrá más contraste y puede verse distinta en todos los consumidores que adopten los tokens actualizados.
- Las versiones de tokens empaquetadas en consumidores no se actualizan automáticamente; cada producto actualiza su artefacto conforme a su proceso.
- La prueba de contraste no sustituye la verificación de los pares reales usados por cada componente o producto.
- Los consumidores que fijan versiones deben actualizarse explícitamente. El tarball adoptado localmente no se publica y no se instala en productos distintos del piloto por esta decisión.

## Referencias

- Contrato de `brand`: `accessibility.contrast.text_normal` y definiciones `colors.body-muted`.
- [W3C WAI, criterio 1.4.3: contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), incluidas las excepciones para componentes inactivos.
