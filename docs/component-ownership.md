# Propiedad de componentes

Esta guía implementa el modelo aceptado en ADR-0002. Define quién mantiene cada componente y cuándo puede pasar a Bigso UI compartido.

## Elegir dónde vive un componente

| Capa | Cuándo usarla | Quién mantiene el código |
|---|---|---|
| **Spartan Brain** | Primitivas accesibles de Angular, como foco, teclado y semántica ARIA. | El equipo Spartan mantiene la dependencia; cada producto fija su versión y revisa sus actualizaciones. |
| **Bigso UI compartido** | Componentes que resuelven una necesidad corporativa y reutilizable en varios productos. | El responsable asignado al componente compartido mantiene su comportamiento, documentación y compatibilidad con los fundamentos de Bigso. |
| **Componente propio del producto** | Necesidades específicas, exploratorias o urgentes que no justifican esperar un release central. Puede componer Brain y Bigso UI. | El equipo del producto mantiene implementación, accesibilidad, seguridad y comportamiento. |

Spartan describe Brain como dependencia npm mantenida y Helm como código que se copia al producto y queda bajo control local. Bigso adopta esa separación de responsabilidades, pero define sus propias reglas de promoción y soporte. [Introducción](https://www.spartan.ng/documentation/introduction), [instalación](https://www.spartan.ng/documentation/installation).

## Reglas del ciclo de vida

### Componente propio

- El producto puede implementarlo en su aplicación sin pedir que primero se cree o publique un componente en Bigso UI.
- Debe respetar el contrato normativo de `brand`, incluidos tokens, accesibilidad, navegación por teclado, foco visible, movimiento reducido y objetivos táctiles de 44×44 px.
- El equipo del producto es responsable de seguridad, mantenimiento y pruebas adecuadas al comportamiento que implementa.
- La lógica de negocio y la identidad particular permanecen en el producto.

### Código copiado de Bigso UI

- Si el código fuente de Bigso UI está disponible y se copia, desde ese momento el producto es responsable de la copia y de sus cambios locales. Esta regla no promete un CLI ni un catálogo de recetas.
- La copia no recibe actualizaciones automáticas ni se presenta como la versión compartida vigente.
- Se registra como mínimo el componente de origen, repositorio o paquete, versión o revisión de origen, fecha de copia, responsable local y cambios posteriores.
- El responsable local revisa y aplica manualmente las correcciones de accesibilidad y seguridad que se publiquen en el origen; el canal para enterarse de esas correcciones aún debe definirse.
- No hay aún una herramienta común que genere o actualice copias. Cada producto mantiene un registro local de procedencia hasta que una decisión posterior establezca un formato compartido.

### Componente compartido

- Debe responder a una necesidad demostrada en más de un producto; un solo producto conserva la opción de mantener su componente local.
- Debe tener una persona responsable de mantenimiento y una especificación de comportamiento.
- Debe cumplir los tokens y reglas corporativas de accesibilidad, y documentar dependencias, estados y ejemplos de uso.
- Los cambios compartidos pasan por revisión y evidencia de compatibilidad antes del release que se decida en ADR-0004.
- La lógica de negocio y los detalles de marca propios de un producto no entran en el componente compartido.

## Promoción de producto a compartido

1. El producto registra el problema y la evidencia de necesidad en otro producto.
2. Un proponente identifica un responsable que mantendrá el componente compartido.
3. Se separan las decisiones corporativas de la lógica e identidad particulares del producto.
4. Se documentan el contrato de comportamiento, API, estados, dependencias y criterios de accesibilidad.
5. Se revisa el componente contra el contrato normativo y se valida en los consumidores acordados.
6. Tras la aceptación de la promoción, Bigso UI mantiene el componente compartido. La copia existente en cada producto permanece bajo responsabilidad local hasta que ese producto decida migrarla.

## Límites pendientes

- ADR-0004 acepta el paquete Angular para la prueba local y excluye del MVP un catálogo separado de recetas copiables. La necesidad de ofrecerlas se reevaluará con evidencia del piloto.
- El repositorio aún no establece una ubicación o formato común para registrar la procedencia de copias.
- Las variantes privadas y extensiones locales no son variantes oficiales de Bigso UI hasta que se promuevan y revisen.
- Esta guía no autoriza publicar paquetes ni migrar productos.
