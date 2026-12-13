# ADR-0028 — Alcance de la referencia Bigso con Spartan

**Sustituido en alcance y cierre el 2026-12-11 por [ADR-0031](0031-redireccion-a-sistema-bigso-ui-p0.md). Se conserva la decisión histórica, no es el objetivo vigente.**

- **Estado** Aceptado
- **Fecha** 2026-12-10
- **Decisor** Carlos Montes
- **Relacionados** ADR-0002, ADR-0003, ADR-0004, ADR-0013, ADR-0020 y ADR-0027

Carlos aprobó el [objetivo detallado](../propuestas/objetivo-bigso-spartan-tailadmin.md) como una sola entrega. Comprende las 92 vistas del inventario, cinco composiciones del piloto, bloques y layout administrativo en `@bigso/ui`, y una plantilla administrativa probada en un consumidor independiente.

`brand` define los colores corporativos. Spartan aporta las primitivas, la interacción y los estilos de base. Se delega la elección entre Maia y Luma y la resolución documentada de contradicciones para reutilizar las recetas oficiales. La distribución compartida sigue en `@bigso/ui`. La aplicación de referencia y la adopción en producto se demuestran en `mi-bigso-frontend`.

La matriz congela el alcance y registra la evidencia por vista. Cada incumplimiento de un criterio obligatorio bloquea el cierre hasta corregirlo o contar con una excepción explícita. Los hallazgos fuera del alcance se conservan para otro objetivo.
