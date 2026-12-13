# Inventario de duplicación y valores literales del segundo ensayo

Se conservaron `intento2.ts`, `styles.css` y `spartan-theme.css`. [Inventario automatizado y hashes](inventario-estatico.json). La búsqueda se limita a colores hex/rgb/hsl/oklch, estilos inline y declaraciones `--radius`; no es un análisis semántico exhaustivo de duplicaciones, CSS ni una verificación visual.

- Se detectaron **cero** colores literales y **cero** estilos inline según esas expresiones; el tema usa alias de tokens para colores.
- Hay **un** radio literal, `--radius: 0.625rem`, en el adaptador Luma. Debe justificarse y mantenerse alineado con la receta Luma; no se afirma que sea color corporativo ni que su presencia implique incumplimiento automáticamente.
- `spartan-theme.css` es byte a byte idéntico al archivo de la demo integrada en el snapshot analizado (SHA-256 `48ae07da5b0858b9f91e4bb1793df8b608a61480a3bfbf8e2b2c7fe52cd2b8ad`). Esto revela duplicación del adaptador entre ambos consumidores; el hash no permite determinar cuándo ni quién lo copió. Revisar distribución y mantenimiento antes de afirmar ausencia de duplicación.
- En `intento2.ts` se utilizan APIs públicas de shell, tabla, filtros y diálogos; la búsqueda textual no detecta si existen duplicaciones funcionales expresadas de otra manera. Los datos de ejemplo, cinco filas, 18 registros y cadenas de interfaz son literales de la demostración, no tokens visuales.

El gate del agente sigue abierto: no se acreditó el modelo/configuración heredados, la revisión con lector de pantalla ni una auditoría exhaustiva de duplicación; se mantiene el límite de dos intentos de la evaluación. La evidencia corresponde al tarball anterior, no sustituye validación del paquete integrado definitivo.
