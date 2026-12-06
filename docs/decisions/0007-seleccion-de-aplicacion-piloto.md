# ADR-0007: Selección de la aplicación piloto

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0001, ADR-0002, ADR-0004, ADR-0006

## Contexto

La fase de piloto requiere una aplicación Bigso real que permita evaluar la integración y el costo de adopción. La revisión técnica identificó `mi-bigso-frontend` como una aplicación pequeña en Angular 22.3 con rutas de autenticación, dashboard, IAM y página de sistema de diseño. No se observó Tailwind declarado, por lo que la preparación para Spartan/Tailwind debe comprobarse.

## Criterios de decisión

- Usar una aplicación Bigso real.
- Mantener acotado el alcance inicial de integración.
- Probar componentes compartidos sin imponer la identidad corporativa a productos hijos.
- Validar el stack existente antes de definir trabajo de migración.

## Opciones consideradas

- `mi-bigso-frontend`: portal pequeño en Angular 22.3.
- `back-office-frontend`: aplicación administrativa más amplia en Angular 22.2 y Tailwind 3.4.
- `idp-web-client`: portal de autenticación en Angular 18.2 y Tailwind 3.1.
- `ordamy-frontend`: producto multi-tenant amplio en Angular 21.2 y Tailwind 3.4.

## Decisión

Seleccionar **`mi-bigso-frontend`** como aplicación piloto de Bigso Design System. La selección corresponde a la fase 7 de la hoja de ruta; no autoriza adelantar la migración ni agregar dependencias antes de aceptar los ADRs de fuente normativa, propiedad y distribución.

La selección no determina si la prueba técnica de la fase 3 se realizará dentro de esta aplicación o en un consumidor aislado. Esa decisión se tomará con la evidencia del ADR-0004 y sin afectar el producto antes de su aprobación.

## Consecuencias

### Beneficios

- La integración se validará en un portal Bigso real y de alcance acotado.
- Se comprobará la viabilidad de Angular y se identificarán las necesidades de Tailwind antes de ampliar el sistema.

### Costos y riesgos

- Tailwind no aparece declarado en la revisión inicial; Spartan puede requerir trabajo de compatibilidad.
- La revisión inicial no ejecutó builds ni verificó dependencias instaladas.

### Trabajo habilitado

- Preparar la evaluación técnica de `mi-bigso-frontend` para las fases de prueba y piloto.
- Confirmar su estado de build, rutas y dependencias cuando se llegue a la prueba técnica.

## Revisar esta decisión cuando

- La aplicación no pueda compilarse o no sea la superficie que el responsable desea usar como piloto.
- La prueba técnica demuestre que otro consumidor reduce de manera sustancial el riesgo o costo de integración.
