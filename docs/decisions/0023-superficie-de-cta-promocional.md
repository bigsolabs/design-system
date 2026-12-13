# ADR-0023: Superficie de la CTA promocional de la landing

- **Estado:** Aceptado el 2026-12-09
- **Fecha:** 2026-12-07
- **Responsable:** Carlos Montes
- **Decisor:** usuario
- **Relacionados:** ADR-0003, ADR-0013, ADR-0020

## Contexto

ADR-0020 exige que las superficies de interfaz del piloto, incluidas las que contienen una acción, provengan de `@bigso/ui`. La landing tiene una CTA final única, `.final-cta-card`, cuyo gradiente, radio, tipografía y distribución de contenido se implementan en `mi-bigso-frontend/src/styles.css`. El enlace interno ya usa `BigsoLink`, y el logo/formas que la decoran son contenido de marca del piloto.

El contrato de `brand` contiene tokens para acciones y superficie de marketing clara, pero no define una superficie oscura de CTA ni un texto secundario para ella. La CTA actual conserva una base oscura en ambos temas. Mover el contenedor a `@bigso/ui` sin definir la fuente de color trasladaría los valores literales al paquete o dejaría la presentación en el piloto, lo que incumpliría los ADR-0003/0020.

## Opciones

### A. Añadir tokens semánticos para la superficie oscura de CTA — recomendada

Incorporar seis roles a `brand`: `brand-marketing-cta-surface` (`hsl(242 33% 14%)`), `brand-marketing-cta-gradient-end` (`hsl(244 42% 24%)`), `brand-marketing-cta-glow` (`hsl(243 75% 61% / 55%)`), `brand-marketing-cta-foreground` (blanco), `brand-marketing-cta-eyebrow` (`hsl(246 100% 86%)`) y `brand-marketing-cta-body` (`hsl(244 30% 84%)`). Declarar los mismos valores en ambos temas para conservar deliberadamente la superficie oscura aunque el tema global cambie. El valor del eyebrow se ajusta frente al literal actual para superar AA bajo el glow candidato.

Crear `BigsoMarketingCtaSurfaceComponent` (`<bigso-marketing-cta-surface>`) como componente presentacional **Piloto** de `@bigso/ui`, sin inputs ni salidas: solo proyecta el contenido y controla la superficie, el gradiente, el radio, el espaciado interno y su adaptación responsive. El piloto conserva copy, `BigsoLink`, logo y formas editoriales, que no son controles.

Con una estimación de cuatro muestras (extremos del gradiente y glow compuesto sobre ambos), los ratios mínimos candidatos son 8.61:1 para blanco, 4.71:1 para eyebrow y 5.37:1 para texto secundario. Esta muestra no certifica todos los puntos intermedios; la validación completa del gradiente forma parte de la implementación.

**Impacto:** amplía el contrato de `brand` y mantiene aproximadamente el aspecto actual. Los valores candidatos se vuelven normativos solo tras aprobación y regeneración/verificación de tokens.

### B. Usar tokens generales existentes y adaptar la CTA al tema

Construir la superficie en `@bigso/ui` con `surface`, `surface-raised`, `ink`, `body` y tokens de marca ya disponibles, mostrando una variante clara en tema claro y una oscura en tema oscuro.

**Impacto:** no añade tokens corporativos, pero cambia deliberadamente la presentación actual de la landing y la vincula al tema global.

## Recomendación original

Se recomendó la opción A para conservar el panel oscuro y volverlo fuente canónica en `brand` y superficie portable de `@bigso/ui`. Fue aceptada el 2026-12-09; la revisión visual integral y contraste del gradiente permanecen como criterios de verificación, sin publicar el paquete.

## Decisión ejecutiva

Aceptado por Carlos Montes el 2026-12-09: opción A recomendada, seis tokens y BigsoMarketingCtaSurfaceComponent presentacional en @bigso/ui.
