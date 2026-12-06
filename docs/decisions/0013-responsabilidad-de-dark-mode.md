# ADR-0013: Responsabilidad de modo oscuro

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0002, ADR-0003, ADR-0009, ADR-0010, ADR-0012

## Contexto

El contrato corporativo v2.3 define valores base y oscuros, prioridad de tema explícito (`.light`/`.dark`) sobre la preferencia del sistema y fallback automático a `prefers-color-scheme`. La responsabilidad de Bigso Design System debe distinguirse de las decisiones de adopción de cada producto.

## Decisión

Bigso Design System garantiza:

1. Que los tokens disponibles para consumo tengan valores coherentes para temas claro y oscuro, con el mecanismo explícito y fallback del contrato.
2. Que los componentes compartidos de `@bigso/ui` consuman tokens semánticos y mantengan su presentación y estados en ambos temas.
3. Que la cobertura se valide en tokens y componentes compartidos, incluidos estados interactivos, foco, contenido superpuesto y feedback.

Cada producto decide si adopta modo oscuro en toda su interfaz, ofrece un selector, persiste una preferencia o utiliza solo el tema que necesita. Estas capacidades globales del producto quedan fuera de los criterios de aceptación de Bigso Design System. Los componentes propios de cada producto pueden consumir los temas si el producto decide adoptarlos.

El usuario definió este límite el 2026-12-06.

## Consecuencias

- La fase 4 evalúa tokens completos para claro/oscuro.
- La fase de componentes exige que `@bigso/ui` no fije colores incompatibles con el tema activo.
- El piloto demuestra la integración; no es requisito que `mi-bigso-frontend` implemente una configuración global de tema oscuro.
- El contrato YAML de `brand` conserva la autoridad sobre valores y semántica.

## Evidencia para cerrar la aceptación

- La salida del generador expone valores base y oscuros para los tokens de color utilizados.
- Cada componente compartido se inspecciona en ambos temas y en sus estados interactivos.
- Los valores oscuros no se inventan ni se sustituyen por colores locales en `@bigso/ui`.

## Revisar esta decisión cuando

- El contrato defina una política distinta de herencia/adopción de temas o los productos requieran un modelo compartido de preferencias.
