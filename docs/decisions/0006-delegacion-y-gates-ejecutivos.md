# ADR-0006: Delegación técnica y gates ejecutivos

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0001, ADR-0002, ADR-0003, ADR-0004

## Contexto

El objetivo del proyecto contempla revisión técnica delegada y participación ejecutiva del usuario en decisiones de alcance, riesgo y publicación. La regla vigente del ADR-0001 pide confirmación previa para cada grupo de cambios, lo que puede trasladar al usuario decisiones operativas de bajo riesgo. Hace falta definir una delegación clara sin quitarle autoridad sobre decisiones ejecutivas.

## Criterios de decisión

- Delegar investigación y trabajo técnico dentro de decisiones aceptadas.
- Mantener la autoridad del usuario sobre alcance, riesgos importantes y publicación externa.
- Evitar que una propuesta o una interpretación del agente se convierta silenciosamente en decisión.
- Escalar cambios difíciles de revertir o que afecten contratos y consumidores.

## Opciones consideradas

### Confirmación del usuario antes de cada acción

Máximo control y trazabilidad, pero detiene trabajo rutinario y exige intervención continua.

### Delegación completa al agente

Reduce la intervención operativa, pero puede cambiar alcance, contratos o compromisos externos sin revisión ejecutiva.

### Delegación por alcance con gates ejecutivos

El agente trabaja dentro de ADRs aceptados. El usuario decide en gates definidos y autoriza aparte acciones externas o de alto impacto.

## Decisión

Adoptar la delegación técnica con aprobaciones ejecutivas. Esta decisión formaliza el objetivo activo del usuario: revisión técnica delegada y participación ejecutiva en alcance, riesgo y publicación.

| Nivel | Incluye | Regla |
|---|---|---|
| **Delegado** | Investigar, comparar opciones, preparar ADRs y ejecutar/verificar consecuencias de ADRs aceptados. Resolver detalles técnicos reversibles dentro del alcance aprobado. | El agente puede decidir e implementar sin aprobación por archivo o comando. Debe registrar decisiones relevantes y reportar resultados. |
| **Gate ejecutivo** | Cambios de alcance, fuente normativa, identidad/herencia, propiedad/promoción de componentes, MVP, piloto, compatibilidad y política de versiones. | Presentar opciones, impacto y recomendación; esperar decisión del usuario antes de aceptar el ADR o implementar lo dependiente. |
| **Autorización específica** | Publicar o deprecar paquetes, migrar productos, cambios incompatibles, borrar o mover fuentes, incurrir en gasto o cambiar servicios/configuración externos. | Requiere aprobación explícita para la acción concreta. |

Ante riesgos de seguridad, privacidad, datos, API pública o efectos difíciles de revertir, el agente pausa y escala antes de actuar. Si una acción depende de un ADR propuesto, prepara la decisión necesaria y no implementa lo dependiente. Anunciar avances no equivale a pedir aprobación; se solicita decisión en los gates definidos.

## Consecuencias

### Beneficios

- El usuario interviene en decisiones ejecutivas sin revisar cada detalle operativo.
- La ejecución queda vinculada a decisiones aceptadas y revisiones técnicas.
- Los límites para publicación y efectos externos quedan explícitos.

### Costos y riesgos

- El agente debe clasificar correctamente alcance, riesgo y reversibilidad.
- Un límite ambiguo debe escalarse; esto puede pausar trabajo hasta aclararlo.
- Se requiere mantener los ADRs y la hoja de ruta actualizados.

### Trabajo habilitado si se acepta

- Sustituir en `AGENTS.md` la confirmación previa por cada acción por gates ejecutivos y límites de autorización.
- Continuar investigación, borradores e implementación local cubierta por ADRs aceptados.
- Elevar al usuario los gates indicados en esta decisión.

## Revisar esta decisión cuando

- El usuario solicite volver a confirmar cada acción.
- Un cambio no autorizado afecte alcance, riesgo, contratos o consumidores.
- La delegación produzca demoras repetidas o falta de control ejecutivo.
