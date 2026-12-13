# ADR-0014: Matriz de compatibilidad de Bigso UI

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0004, ADR-0008, ADR-0010

## Contexto

En el inventario inicial del 2026-12-06, el paquete de origen declaraba Angular `>=18 <23` y compilaba con Angular 18.2; la evidencia local solo valida su consumo en `mi-bigso-frontend` con Angular 22.3.0, Tailwind CSS 4.3.5 y Spartan Brain 1.11.2/CLI 1.10.0; el build se ejecutó con Node 22.22.3. No se probó una segunda combinación ni otros productos. La implementación local no equivale a una promesa de compatibilidad para todos los rangos declarados.

## Decisión

Para el MVP, declarar soporte únicamente para la combinación probada en el piloto: Angular 22.3.0, Tailwind CSS 4.3.5, Spartan Brain 1.11.2 y Spartan CLI 1.10.0, con Node 22.22.3 para el build. Ajustar `peerDependencies` y la documentación para no sugerir soporte Angular 18–22 sin evidencia. Antes de ampliar el rango, agregar builds de consumidor que cubran los extremos del rango propuesto y mantenerlos en CI.

La matriz versionada debe registrar framework, herramienta de estilos, integración Spartan, Node requerido para compilar, versión de Bigso UI y resultado. La compatibilidad no se inferirá solo de `peerDependencies` ni de compilar el paquete en aislamiento.

## Alternativas

1. **Mantener el rango amplio declarado (`>=18 <23`).** Conserva flexibilidad, pero afirma compatibilidad sin pruebas en Angular 18–21.
2. **Declarar solo la línea probada y ampliar por evidencia.** Recomendado: limita la promesa inicial y permite crecer mediante builds de consumidor reproducibles.
3. **Probar varias líneas antes de declarar soporte amplio.** Requiere más infraestructura y mantenimiento, pero puede ser adecuado si productos reales necesitan varias versiones.

El usuario aceptó esta matriz inicial el 2026-12-06. La combinación probada es el baseline de Bigso UI; no se garantiza compatibilidad con Angular 18–21 ni con otras versiones de Tailwind/Spartan. Antes de ampliar la matriz se requiere build de consumidor en cada extremo propuesto y mantener esa verificación en CI.

## Aprobación ejecutiva

- **Baseline inicial:** Angular 22.3.0, Tailwind CSS 4.3.5, Spartan Brain 1.11.2, Spartan CLI 1.10.0, `@ng-icons/core` 29.10.0, `@ng-icons/heroicons` 29.10.0, RxJS 7.8.2; Node 22.22.3 para compilar.
- **Ampliación futura:** requiere propuesta respaldada por productos consumidores y pruebas automatizadas del rango a soportar.

## Consecuencias si se acepta

- La documentación deja explícito el límite de la evidencia.
- Los rangos de peer dependency dejan de prometer versiones no verificadas.
- Ampliar compatibilidad requiere evidencia de consumidor y revisión del ADR.
- Esta decisión no autoriza migrar otros productos ni publicar paquetes.

