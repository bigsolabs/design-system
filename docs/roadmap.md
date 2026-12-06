# Hoja de ruta de Bigso Design System

**Estado:** fases aprobadas por el usuario el 2026-12-06. La aprobación confirma el orden y los resultados; las decisiones técnicas siguen pendientes de sus ADRs.

| Fase | Resultado | ADRs y condición de avance |
|---|---|---|
| **0. Base del proyecto** | Repositorio, reglas, idioma, delegación e inventario de fuentes. | **Completada:** repo aislado, reglas en español, plantilla/hoja de ruta/inventario presentes y ADR-0001, ADR-0005 y ADR-0006 aceptados. ADR-0001 se alineó con los gates de delegación del ADR-0006. |
| **1. Propósito y límites** | Objetivos, exclusiones y relación entre fundamentos corporativos, Bigso UI y sistemas propios de producto. | **Completada:** ADR-0009 aceptado. |
| **2. Fuente normativa y propiedad** | Fuente canónica del contrato; reglas para componentes compartidos, propios y promoción. | **Completada:** ADR-0002, ADR-0003 y ADR-0011 aceptados; reglas iniciales registradas en `docs/component-ownership.md`. El formato de procedencia se afina en fases posteriores. |
| **3. Prueba de viabilidad** | Aplicación Angular de prueba con tokens, un componente compartido y uno propio; evidencia de estilos, temas, dependencias y esfuerzo de uso. | **En curso:** ADR-0004 aceptado. Los repositorios reales construyen `@bigso/ui`, el piloto lo instala desde un tarball local y migró el import; Tailwind v4/Spartan y tokens del contrato están integrados; el sidebar propio vive en `mi-bigso-frontend`. Pasan validación de contrato/tokens, typecheck y build de producción de la copia local. Preview con datos ficticios comprobó menú compartido en claro/oscuro, Tab y Escape con retorno de foco. Falta validar cambios/estados pendientes del menú y el drawer móvil. Sin publicar. Evidencia en `docs/verificaciones/piloto-local.md`. |
| **4. Fundamentos ejecutables** | Generación de tokens y temas desde la fuente acordada, separados de los temas particulares de cada producto. | **Implementada en versión inicial:** el generador común y la copia consumidora resuelven referencias, detectan conflictos y producen tokens claros/oscuros desde la fuente vigente de `brand`; `@bigso/ui` y sus componentes deben cubrir ambos temas (ADR-0013). `design-system:tokens -- --check` confirma la salida del piloto. La adopción general de modo oscuro queda a criterio de cada producto. La sincronización reproducible de `inputs/baseline/` quedó documentada y automatizada; falta verificar el flujo en un checkout independiente. |
| **5. MVP de componentes** | Primer incremento documentado y verificable, incluido el menú de perfil compartido y el sidebar propio del piloto. | **Aprobada:** ADR-0010 aceptado. DataTable y calendarios personalizados requieren necesidad demostrada. |
| **6. Documentación y agentes** | Catálogo, ejemplos y guía `bigso-ui`, incluido el flujo para componentes propios. | Documentar el procedimiento operativo derivado de ADR-0002. |
| **7. Piloto en producto** | Migración del import de `mi-bigso-frontend`; evaluación del menú compartido y del sidebar propio. | **En curso:** ADR-0007, ADR-0008 y ADR-0010 aceptados. El import del piloto apunta a `@bigso/ui`, consumido desde `dist/bigso-ui-1.0.1.tgz`; el sidebar quedó propio del producto. Se revisaron visualmente ambos temas y se comprobó por teclado el cierre del menú con restauración del foco. Falta drawer móvil y estados funcionales adicionales. No publicar ni deprecar. Evidencia en `docs/verificaciones/piloto-local.md`. |
| **8. Gobierno y crecimiento** | Responsables, contribuciones, versiones, compatibilidad, releases y retiro de componentes. | ADRs de mantenimiento y publicación aceptados antes de escalar. |

## Ciclo de trabajo

Para cada decisión: reunir contexto y opciones; redactar ADR; esperar revisión y confirmación; aceptar o rechazar; implementar lo que habilite y actualizar esta hoja de ruta. Un ADR propuesto no autoriza implementación dependiente de esa decisión.

## Decisiones ejecutivas pendientes

- Confirmar el nombre disponible y autorizar de forma específica cualquier publicación o deprecación, según ADR-0004.

## Preguntas abiertas

- ¿Qué formato común se adoptará para registrar la procedencia de componentes copiados entre productos?
- ¿La evidencia del piloto justificará ofrecer recetas copiables además del paquete Angular aceptado para la prueba (ADR-0004)?
- ¿Qué versiones de Angular, Tailwind y Spartan se soportarán en el MVP?

Las estimaciones se definirán después de cerrar alcance y ejecutar la prueba técnica.
