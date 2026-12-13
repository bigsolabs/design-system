# ADR-0033 — Catálogo y ejemplo junto a Bigso UI, piloto separado

- Estado: Aceptado por Carlos Montes el 2026-12-11.
- Responsable: Carlos Montes.
- Modifica: ADR-0031 y objetivo P0 en ubicación del catálogo y ejemplo. Acota ADR-0027 en ubicación futura de la plantilla.

## Contexto

La referencia se ubicó inicialmente en el piloto para probar consumo real y aprovechar una aplicación existente. Al crecer mezcló catálogo, demostraciones y producto, haciendo depender la revisión de UI de rutas, autenticación y configuración del producto.

## Decisión

El catálogo ejecutable de componentes, variantes y estados vivirá en el repositorio actual de Bigso UI como aplicación de desarrollo separada de la biblioteca. El ejemplo completo de CRUD y el código de partida de shell/CRUD vivirán allí como aplicaciones o fuentes de ejemplo, consumiendo exclusivamente la API pública del paquete.

No se crea un tercer repositorio. El catálogo y el ejemplo no entran en el artefacto publicable. La herramienta concreta se decide por viabilidad posterior, sin dar por aprobado Storybook ni agregar dependencias ahora.

`mi-bigso-frontend` conserva adopción real y regresiones de integración. La prueba de distribución se ejecuta en consumidor temporal independiente, instalado desde tarballs, sin alias de fuente ni dependencia del árbol de desarrollo. No basta con que el ejemplo del repositorio compile.

`bigso-design-system` conserva definiciones, ADRs, catálogo normativo, guía operativa/runbook y paquete de tokens actual. El catálogo generado se relaciona con esos contratos sin duplicar su autoridad. El runbook es documentación de operación y verificación. No es el nombre de la aplicación de demostración.

## Consecuencias y límites

Permite revisar componente, ejemplo y pruebas en un mismo cambio de la biblioteca. Obliga a validar que las aplicaciones de desarrollo no oculten fallos de exports, CSS o peers mediante imports internos. Mantiene la prueba independiente y el piloto como puertas distintas.

Esta aprobación habilita definir y auditar la distribución. En el paso actual no se mueve, elimina ni implementa código. Las referencias y plantilla existentes quedan donde están hasta un plan de migración posterior. Se preservan historial, contratos, servicios y autenticación del producto. Sin publicación ni ampliación del P0.
