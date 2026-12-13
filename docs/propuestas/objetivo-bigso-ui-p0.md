# Objetivo vigente — Bigso UI P0 con Spartan Luma

Aprobación de redirección y Luma por Carlos Montes el 2026-12-11. ADR-0031/0032. La distribución se actualiza por ADR-0033. La definición técnica exacta está en el [catálogo P0](../catalogo-p0.md). El documento original es referencia reconciliada, no autoridad sobre decisiones posteriores.

## Resultado

Entregar un sistema reutilizable que permita construir una gestión de clientes con shell administrativo, navegación, encabezado, filtros, tabla, paginación, estados y diálogos mediante APIs públicas documentadas, sin CSS de componentes ad hoc. Usar Luma, colores canónicos y únicamente las excepciones explícitas de ADR-0032. Documentación en español y código/API con sus nombres reales.

## Alcance finito

- 18 contratos de componentes, ocho bloques B01–B08, dos layouts L01/L03, ocho convenios espaciales y doce patrones enumerados en el catálogo. Cada contrato se implementa o acredita mediante una composición documentada, sin exigir un wrapper Angular por nombre.
- CRUD de clientes ficticios en memoria con nombre, correo y estado activo/inactivo. Listar, buscar, filtrar por estado, ordenar nombre/correo, paginar, crear, consultar, editar, eliminar con confirmación y cancelar sin mutación. Dieciocho registros de muestra y página de cinco filas permiten probar límites. Sin selección masiva.
- Estados deterministas de carga, error con reintento, colección vacía y búsqueda sin resultados, además de éxito y formulario inválido. Controles de demostración claramente separados de la API de negocio.
- Catálogo JSON generado con ID, categoría, estado, import real o receta de composición, documentación, ejemplos y pruebas. Ningún export conceptual se anuncia como real. API confirmada con build y consumidor.
- Catálogo ejecutable y ejemplo CRUD en aplicaciones de desarrollo separadas dentro del repositorio de Bigso UI, con ejemplos identificables de las variantes incluidas. `mi-bigso-frontend` conserva el piloto y su integración real. El mecanismo de stories se define por viabilidad del proyecto, sin exigir montar Storybook ni otra aplicación de catálogo para cerrar este corte.
- Plantilla local de shell y CRUD en el repositorio de Bigso UI, fuera del artefacto publicable, con puntos de identidad, navegación, permisos y datos del producto, probada en workspace independiente. Paquetes UI/tokens con lockfiles, integridad y CSS de producción comprobados.
- Adopción acotada del shell y la composición CRUD en el piloto. El CRUD ficticio vive en la referencia y no sustituye flujos reales. Regresión del perfil y autenticación en el área afectada. Los componentes visuales vienen de `@bigso/ui`.
- Guía de uso, procedencia y licencias, compatibilidad, catálogo, changelog y skill `bigso-ui` alineados. Ensayo de agente en consumidor limpio con APIs reales.

## Puertas y orden

| Puerta | Trabajo | Evidencia para avanzar |
|---|---|---|
| G0 | Definición exacta y reconciliación | Catálogo enumerado, excepciones y ADRs presentes. Revisar fichas y APIs antes de cambiar UI. |
| G1 | Auditoría acotada de las piezas P0 y viabilidad Luma | Tabla conservar/adaptar/falta por ID, procedencia, diferencias de API y empaquetado. Sin reconstruir todo el repositorio. |
| G2 | Fundamentos y contratos ejecutables | Tokens sin deriva, Luma verificable y componentes/bloques completos por contrato. |
| G3 | Corte CRUD y referencia | Todos los recorridos y estados del alcance funcionan con datos locales. |
| G4 | Consumo y piloto | Instalación limpia, build AOT, CSS, plantilla personalizable y regresiones afectadas. |
| G5 | Auditoría final y aceptación | Todos los criterios de abajo acreditados y revisión ejecutiva del resultado. |

## Criterios de cierre

1. Cada ID del catálogo tiene ficha con propósito, uso/no uso, anatomía, API o composición real, variantes, estados aplicables, responsive, accesibilidad, tokens, procedencia/licencia y pruebas. El estado Piloto/Experimental no se convierte automáticamente en Estable.
2. Los recorridos CRUD y estados enumerados pasan pruebas de integración y teclado, incluyendo cancelar, errores, cero resultados, limpieza, orden, cambio de filtro que reinicia página y extremos de paginación.
3. Shell y CRUD se revisan en 375/768/1024/1440 px y claro/oscuro. Probar alrededor de 1024 para el cambio de navegación. Sin overflow horizontal global, con scroll de tabla local etiquetado cuando sea necesario. Overlay móvil con foco contenido, Escape y retorno. Escritorio no modal.
4. Controles con nombre, foco visible y targets ≥44×44, sin solapamientos. Diálogos con título, descripción y acción inicial segura en destrucción. Movimiento reducido respetado y overlays con tema correcto.
5. axe-core sin problemas críticos/serios pendientes en las composiciones P0, más revisión manual de teclado, foco, contraste y recorrido con lector de pantalla de shell, filtros, tabla y formulario. Registrar herramienta, navegador y resultado. La automatización no certifica conformidad global.
6. Builds de biblioteca y consumidores, lint, typecheck y pruebas relevantes verdes. Instalación independiente sin ocultar errores peer mediante `--legacy-peer-deps`. CSS de producción incluye las clases del paquete. Compatibilidad limitada a la combinación acreditada. P0 es cliente Angular, sin promesa SSR/hydration ni implementación de SSR en este corte.
7. Una tarea reproducible de agente construye shell y gestión de clientes en consumidor limpio usando skill/catálogo. Registrar modelo, configuración, contexto, intentos, errores de API, duplicados, hardcodes y correcciones. Límite de dos intentos. Si falla, registrar el requisito no acreditado y elevarlo, sin declarar éxito ni abrir una batería indefinida de modelos.
8. Revisión humana del shell y CRUD completos en ambos temas. Carlos acepta o solicita correcciones concretas contra las fichas. Ningún criterio obligatorio se omite sin excepción ejecutiva explícita.

## Exclusiones y reglas de parada

No son entregables las 92 rutas anteriores, todo P1/P2, dashboards, charts avanzados, calendario, IA, mensajería, file manager, Kanban, marketing, autenticación nueva, backend, autorización de negocio, servicios externos, publicación o migración de otros productos. Un tema alternativo de producto y una prueba SSO específica quedan para un objetivo posterior. No eliminar trabajo existente por quedar fuera.

No ampliar variantes ni componentes al descubrirlos. Registrar backlog con motivo y seguir el alcance cerrado. Una investigación inicial y un reintento dirigido por bloqueo. Si persiste, registrar evidencia y seguir tareas independientes. Elevar únicamente requisitos obligatorios sin alternativa autorizada. Cerrar después de G5, no por cantidad de páginas, tests verdes aislados o presupuesto consumido.
