# Accesibilidad del perfil y CRUD integrado

El 12 de diciembre de 2026 se verificó en una copia temporal el build integrado de UI. El recorrido CRUD pasó ocho combinaciones de ancho (375, 768, 1024 y 1440 px) y tema (claro y oscuro), incluyendo foco y teclado; [log](crud-integrado.log) y [resultado](crud-integrado-resultados.json).

La ejecución axe sobre 32 combinaciones de vista/tema/estado encontró 10 violaciones `label-content-name-mismatch`, todas en el botón de perfil de escritorio. Su texto visible empieza por las iniciales, mientras el nombre accesible conservado antepone el nombre de la persona. [Log](a11y-integrado.log) y [detalles](a11y-integrado-bloqueos.json).

Se preparó una corrección en copia aislada: nombre seguido por iniciales en el DOM, espacio explícito Angular `&ngsp;` y `order:-1` en el avatar para conservar la disposición visual. El nombre accesible público se conserva. Se probó en Chromium a 375 y 1440 px, claro y oscuro, verificando nombre exacto abierto/cerrado, orden visual y la regla axe; [prueba](profile-regresion.spec.cjs) y [log](profile-regresion.log). Una inspección humana con VoiceOver sigue pendiente. Esta evidencia se obtuvo antes de aplicar la corrección a la biblioteca real; se deben repetir las pruebas tras integrarla.

Con la corrección en la copia temporal se repitieron las 32 auditorías axe: ninguna violación crítica o seria. [Log](a11y-profile-corregido.log) y [resultados, incluidos casos incompletos](a11y-profile-corregido-resultados.json). axe no sustituye las comprobaciones manuales de contraste, foco o lector de pantalla.
