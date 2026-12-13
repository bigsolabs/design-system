# Verificación — Tema Spartan Bigso autónomo

## Resultado

`@bigso/tokens/spartan-bigso.css` se genera desde el contrato YAML canónico y contiene en un mismo artefacto los tokens corporativos `--color-*` y los roles semánticos que Spartan utiliza. Los roles semánticos incluyen valores Bigso literales y no dependen de cargar `tokens.css`. La hoja genérica continúa disponible por separado.

La hoja oficial Luma de Spartan se mantiene intacta y se importa antes del tema Bigso para que los valores corporativos prevalezcan. El consumidor elige `tokens.css` o `spartan-bigso.css`; no carga ambas.

## Verificaciones ejecutadas el 2026-12-12

- `npm run tokens`, `npm run tokens:check` y `npm run tokens:package` completaron; el chequeo confirmó que los artefactos están sincronizados con YAML.
- El tarball de tokens incluye `dist/tokens.css` y `dist/spartan-bigso.css`, y publica el subpath `./spartan-bigso.css`.
- Instalación estricta `npm ci --ignore-scripts` en la raíz de `@bigso/ui-angular`: completada.
- Build de ng-packagr de `@bigso/ui`: completado. El artefacto mantiene el CSS upstream `style-luma.css` y ya no publica el antiguo overlay `style-luma-bigso.css`. Permanecen dos avisos conocidos sobre condiciones de export raíz `types` y `default`.
- Instalación estricta `npm ci --ignore-scripts` en `apps/p0-demo`: completada, cero vulnerabilidades reportadas por esa instalación.
- Build de producción `npm run build` del runbook: completado; se incluyeron 524 ejemplos diferidos y no aparecieron avisos CSS.
- Revisión local del Sidebar en `http://127.0.0.1:43900/?demo=runbook&component=sidebar`: en claro, `--primary` resuelve a `hsl(243.4 75.4% 58.6%)` y `--background` a `hsl(210 40% 98%)`; en oscuro, `--primary` resuelve a `hsl(234.5 89.5% 73.9%)` y `--background` a `hsl(222.2 47.4% 11.2%)`. `--sidebar` conserva el color oscuro corporativo en ambos modos y `--radius` queda en `0.625rem`.
- El CSS generado contiene las variables `--primary` y demás aliases con valores directos. En el navegador, cambiar `--color-brand` no actualizó automáticamente `--primary`; una sobreescritura CSS directa de `--primary` sí tuvo efecto y, al retirarla, volvió el valor del tema. Una futura personalización deberá sobreescribir los roles semánticos Spartan (y sincronizar `--color-*` solo donde también se consuman esos tokens corporativos).

## Límites

La personalización por usuario o tenant no se implementó ni se probó. Se confirma viabilidad técnica mediante la cascada de propiedades CSS, pero el contrato de API, precedencia, contraste y persistencia quedan para una decisión futura. No se ejecutaron suites de tests ni se migró `mi-bigso-frontend`.
