# ADR-0005: Idioma de decisiones y definiciones

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionado:** ADR-0001

## Contexto

El usuario pidió que las decisiones y definiciones del proyecto se redacten en español. El repositorio empezó con documentación de gobierno en inglés, lo que dificulta revisar y acordar su contenido.

## Criterios de decisión

- Hacer comprensibles las decisiones al equipo que las define.
- Conservar precisión al mencionar herramientas y conceptos técnicos.
- Evitar traducciones que alteren nombres o identificadores que deben coincidir con el código o la documentación oficial.

## Opciones consideradas

### Documentación de decisiones en inglés

Descartada porque no sigue la preferencia expresada por el responsable.

### Decisiones y definiciones en español, con nombres técnicos originales

Elegida. El texto explicativo, los ADRs, la hoja de ruta, el inventario y las reglas del repositorio se redactan en español. Se conservan sin traducir los nombres oficiales de tecnologías, paquetes, APIs, comandos, archivos e identificadores de código.

## Decisión

Redactar en español todas las decisiones, definiciones, razones, consecuencias y planes del repositorio. Mantener los términos técnicos oficiales en su forma original cuando traducirlos reduzca precisión o impida encontrarlos en código y documentación. Los textos de interfaz se definirán en el idioma que establezca el contrato aplicable al producto.

## Consecuencias

### Beneficios

- El equipo puede revisar y aceptar decisiones en su idioma de trabajo.
- Los nombres técnicos siguen siendo localizables y compatibles con herramientas.

### Costos y riesgos

- Puede haber términos sin una traducción consensuada; se deben definir en contexto y usar de forma consistente.
- Documentos de terceros y fuentes originales pueden permanecer en su idioma de origen.

### Trabajo habilitado

- Mantener en español la documentación de gobierno existente y la futura.
- Usar esta política al crear y revisar ADRs, guías y decisiones técnicas.

## Revisar esta decisión cuando

- El responsable solicite un idioma de trabajo distinto o una política bilingüe.
