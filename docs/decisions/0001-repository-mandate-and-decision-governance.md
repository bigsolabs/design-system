# ADR-0001: Mandato del repositorio y gobierno de decisiones

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisores:** usuario y colaborador de implementación
- **Relacionados:** ADR-0002, ADR-0003, ADR-0004, ADR-0005

## Contexto

Bigso cuenta con un contrato de sistema de diseño corporativo y una propuesta para reutilizar sus fundamentos y componentes Angular. El responsable confirmó que crear este repositorio es un objetivo decidido y pidió implementar lo que habiliten los ADRs aceptados.

El espacio de trabajo disponible es `/Users/cmontes/BIGSO/brand`. Contiene fuentes existentes y material ajeno al proyecto, y no es un repositorio Git. Por eso el repositorio comienza de forma aislada en `/Users/cmontes/BIGSO/brand/bigso-design-system`.

## Criterios de decisión

- Aislar la implementación del contenido ajeno al proyecto.
- Hacer visible el estado de cada decisión y qué implementación autoriza.
- Avanzar con decisiones aceptadas sin tratar propuestas como aprobaciones.
- Preservar los archivos existentes mientras se decide su autoridad canónica.

## Opciones consideradas

### Usar la raíz actual del espacio de trabajo

Descartada porque la carpeta contiene otros proyectos y activos de marca, y no tiene metadatos Git.

### Crear un repositorio aislado dentro del espacio de trabajo

Elegida para iniciar el trabajo. Delimita el proyecto y permanece dentro de la carpeta autorizada para escritura.

## Decisión

Crear `bigso-design-system` como repositorio Git aislado dentro del espacio de trabajo. Registrar las decisiones de arquitectura en ADRs numerados. Solo un ADR con estado **Aceptado** autoriza implementar esa decisión. Mantener los asuntos no resueltos como **Propuestos**, indicar la evidencia pendiente e implementar las consecuencias aceptadas en la misma iteración cuando sea práctico.

La ejecución técnica se rige por la delegación y los gates ejecutivos de ADR-0006: trabajar dentro del alcance aceptado, elevar decisiones ejecutivas antes de implementar lo dependiente y obtener autorización concreta para efectos externos o de alto impacto. Comunicar grupos de trabajo con su fundamento y resultado; esa comunicación no añade una aprobación previa para tareas técnicas rutinarias.

Los archivos del sistema de diseño en `inputs/baseline/` son copias de referencia. La autoridad normativa, que este ADR dejó abierta, quedó definida posteriormente en ADR-0003: `brand` es la fuente y las copias se derivan de ella.

## Consecuencias

### Beneficios

- El repositorio y su gobierno de decisiones pueden comenzar de inmediato.
- Las fuentes actuales se preservan como línea base sin cambiar silenciosamente su autoridad.
- La implementación futura puede vincularse a decisiones aceptadas explícitamente.

### Costos y riesgos

- El repositorio está dentro del espacio de trabajo de marca por ser la ubicación disponible para escritura; podría trasladarse cuando se defina su ubicación remota u organizacional.
- Los archivos de referencia están duplicados hasta que el ADR-0003 resuelva autoridad canónica y sincronización.
- La ejecución autónoma depende de mantener actualizados los ADRs, la hoja de ruta y los gates del ADR-0006; no requiere confirmación previa por archivo o comando.

### Trabajo habilitado

- Crear y mantener el README, las reglas de trabajo, la plantilla de ADR, la hoja de ruta, el inventario de fuentes y el límite Git del proyecto.
- Proponer ADRs sobre propiedad de componentes, fuente normativa y distribución; solo los ADRs aceptados habilitan implementación.

## Revisar esta decisión cuando

- Se designe otra ubicación canónica o remota para el repositorio.
- El contrato fuente se traslade o mantenga en otro repositorio.
