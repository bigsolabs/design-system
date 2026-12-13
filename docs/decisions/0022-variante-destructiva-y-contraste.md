# ADR-0022: Contraste de la variante destructiva de botón

- **Estado:** Aceptado el 2026-12-09
- **Fecha:** 2026-12-07
- **Responsable:** Carlos Montes
- **Relacionados:** ADR-0003, ADR-0010, ADR-0013, ADR-0020

## Contexto

El contrato canónico actual especifica `button-destructive` con fondo `colors.feedback-error` y texto blanco. La medición WCAG de esos valores da 3,67:1 en el tema claro; en el tema oscuro se mantiene el mismo token de fondo, por lo que tampoco llega a 4,5:1. La nueva biblioteca necesita una variante destructiva para reemplazar controles visuales locales del piloto, y ADR-0020 exige que cada componente cumpla accesibilidad y soporte de ambos temas.

El contrato ya tiene pares semánticos `feedback-error-surface`/`feedback-error-text` en ambos temas. El par claro da 5,73:1. En oscuro, el fondo de error translúcido compuesto sobre la superficie oscura produce 6,92:1 con `feedback-error-text`.

## Propuesta

Actualizar `components.button-destructive` en el YAML canónico de `brand` para usar `colors.feedback-error-surface` como fondo y `colors.feedback-error-text` como texto. La variante conservará una apariencia destructiva reconocible mediante texto, superficie y borde de estado de error; sus tokens cambian automáticamente al tema oscuro. Regenerar CSS, sincronizar baseline y verificar el par de contraste después de la modificación.

La alternativa es definir tokens nuevos de primer plano/fondo destructivos opacos en ambos temas que cumplan 4,5:1 y mantener la presentación de fondo sólido. No se debe publicar ni implementar una variante con la combinación actual de contraste insuficiente.

## Consecuencias esperadas de la opción propuesta

- El estado destructivo obtiene contraste AA con tokens semánticos existentes y funciona en claro/oscuro.
- Cambia el contrato normativo y la apariencia del botón destructivo de fondo sólido a superficie de estado; requiere revisión visual de marca.
- La API `BigsoButtonComponent` no expondrá `destructive` hasta aceptar y verificar esta decisión.
- La aprobación no autoriza publicar paquetes ni cambiar consumidores externos.

## Decisión ejecutiva

Aceptado por Carlos Montes el 2026-12-09: propuesta: superficie y texto destructivos desde `feedback-error-surface` y `feedback-error-text`, con borde de error.
