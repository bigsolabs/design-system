# ADR-0002: Ciclo de vida de componentes compartidos y propios de cada producto

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0001, ADR-0004

> Para la excepción de sourcing del piloto `mi-bigso-frontend`, consultar ADR-0020. El modelo general de componentes propios de producto de esta decisión sigue vigente para los demás consumidores.

## Contexto

Un paquete centralizado `@bigso/ui` puede hacer que los equipos esperen a que se implemente, publique y adopte un componente faltante. En el extremo opuesto, copiar y mantener cada componente en cada aplicación puede generar divergencias y duplicar trabajo.

Spartan documenta una separación entre Brain, primitivas accesibles instaladas desde npm y mantenidas por Spartan, y Helm, código de componentes copiado al proyecto para que el equipo lo posea y adapte. Su CLI instala Brain y copia Helm. La documentación actual requiere Tailwind CSS v4. Esto informa el análisis, pero no define por sí solo la política de propiedad, promoción y distribución de Bigso. [Introducción](https://www.spartan.ng/documentation/introduction), [instalación](https://www.spartan.ng/documentation/installation).

Ya existe `@bigso/ui-angular` v1.0.1 en `/Users/cmontes/BIGSO/@bigso/ui-angular`. Exporta únicamente `BigsoProfileMenuComponent`, que su README define como presentacional; sus estilos usan variables `--bigso-*` y valores propios, sin consumir el contrato corporativo. `mi-bigso-frontend` ya lo consume. Por tanto, el repositorio debe decidir si esa librería evoluciona, permanece separada o queda fuera del alcance antes de crear otra.

El usuario indicó evaluar la evolución de ese paquete como librería de componentes con un nombre nuevo, preservando el comportamiento observable del componente existente y migrando el import del piloto (ADR-0008). La API actualmente consumida —selector `bigso-profile-menu`, tipos, inputs y outputs— es evidencia del punto de partida, no un requisito de compatibilidad para el piloto. El usuario aceptó el modelo de ownership propuesto el 2026-12-06; esto no autoriza publicar ni cambiar consumidores.

## Criterios de decisión

- Permitir que un producto implemente una necesidad propia sin esperar un release compartido.
- Mantener consistentes los comportamientos y semánticas comunes cuando la reutilización sea real.
- Evitar forks sin procedencia y duplicación accidental.
- Mantener la identidad y las reglas de negocio del producto fuera del paquete corporativo.
- Asignar responsables explícitos para mantenimiento y promoción.

## Opciones consideradas

### Solo paquete central

Facilita consistencia y mantenimiento central, pero cada componente faltante puede bloquear al producto y las necesidades particulares pueden distorsionar la API compartida.

### Copiar y poseer todos los componentes

Da control local y rapidez, pero aumenta divergencia, repetición de correcciones y dificultad para detectar mejoras reutilizables.

### Propiedad híbrida con una ruta de promoción explícita

El modelo distingue tres capas. (1) Spartan Brain es dependencia externa para primitivas accesibles. (2) Bigso UI contiene componentes con comportamiento o presentación corporativa reutilizable entre productos. (3) cada producto puede crear y mantener componentes propios, compuestos con Spartan y Bigso UI, sin esperar un release central. Cuando un equipo necesite adaptar código fuente de Bigso UI, podrá copiarlo al producto con registro de procedencia y responsabilidad local por sus cambios. Los tokens y reglas aceptadas aplican en las tres capas.

## Decisión

Adoptar el modelo híbrido de tres capas descrito arriba. Para reducir el costo de la dependencia central, la ruta local no exige que cada componente nuevo se publique primero en Bigso UI. El equipo de producto conserva la decisión de mantener el componente local o proponer su promoción. La promoción requiere uso o necesidad demostrada en más de un producto, una persona responsable del mantenimiento y cumplimiento de los criterios corporativos de accesibilidad y comportamiento.

El procedimiento de contribución concretará los siguientes detalles sin cambiar este modelo:

- El mecanismo mínimo para registrar la procedencia de código copiado y avisar sobre correcciones de seguridad y accesibilidad.
- Qué carpetas y límites de paquetes representan la propiedad del producto.

## Consecuencias

### Beneficios

- Los equipos de producto pueden avanzar localmente y mantener reutilizables los componentes comunes.
- Un componente puede probarse en un producto antes de convertirse en API compartida.

### Costos y riesgos

- Sin lista de promoción y responsables, el límite puede ser subjetivo.
- Copiar código crea obligaciones de procedencia y actualización.
- Componentes locales pueden duplicar trabajo si la búsqueda y el catálogo son débiles.

### Evidencia que debe reunirse en el MVP

- Una prueba que demuestre un componente compartido y otro propio del producto en una aplicación consumidora.
- Una lista de criterios de promoción y un método para rastrear y actualizar código copiado.
- Un componente concreto del primer producto piloto para evaluar el modelo.

## Revisar esta decisión cuando

- Un piloto muestre que los releases bloquean a los equipos o que los componentes compartidos divergen entre productos.
- El costo de mantener código copiado supere el beneficio de la propiedad local.
