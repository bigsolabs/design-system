# Composiciones del piloto Bigso con Spartan

El [objetivo aprobado](../propuestas/objetivo-bigso-spartan-tailadmin.md) pide probar cinco composiciones con los servicios y permisos actuales. Se eligen estas rutas de `mi-bigso-frontend` antes de modificar el portal. Las rutas de ejemplo de `/design-system/referencia` tienen evidencia separada.

| Composición | Ruta real | Aceptación en el piloto |
|---|---|---|
| Dashboard | `/portal` | Datos de contexto e indicadores actuales sobre las superficies Maia. Mostrar módulos habilitados, vacío y error según el servicio real de la página. |
| Listado con tabla y filtro | `/portal/applications` | Tabla de aplicaciones autorizadas con nombre, disponibilidad y enlace. Búsqueda por nombre sobre el conjunto ya autorizado y estado vacío. Mantener el lanzamiento, metadatos canónicos y contexto del tenant. |
| Formulario | `/portal/account` | Campos de edición del perfil en Maia. Conservar contenido, ayuda, campos de solo lectura, gestión de nulos, guardado y mensajes del servicio actual. |
| Confirmación | `/portal/team` | Abrir la confirmación al retirar un integrante. Cancelación y Escape conservan los datos. Confirmar conserva la operación existente del host. |
| Navegación y perfil | Marco `/portal/**` | Adoptar el layout administrativo con enlaces filtrados por permisos. Verificar apertura y foco en móvil, enlace activo, navegación por teclado, menú de perfil y cambio de tenant. |

La verificación usará el contrato de la aplicación con las respuestas locales de `tests-e2e/portal.spec.ts`. Para cada composición se guardarán evidencia de escritorio y móvil, pruebas de los estados aplicables y el resultado de instalación del tarball en el consumidor. Se preservan los guards del producto y las llamadas actuales. La responsabilidad de tema de la biblioteca se verifica en claro y oscuro de acuerdo con ADR-0013.

## Resultados del 10 de diciembre de 2026

Las cinco composiciones están verificadas en las rutas del portal. Se usaron respuestas locales para la API con los guards reales de Angular y los permisos de una organización de prueba. Las capturas corresponden a Chromium en escritorio claro (1440 × 900) y móvil oscuro (375 × 812), ambos con movimiento reducido.

| Composición | Comportamiento verificado | Capturas |
|---|---|---|
| Dashboard | Indicadores con superficies Maia e iconos Lucide, estados de módulos con y sin datos, alerta por error y superficies con los roles de `brand` en claro y oscuro. | [Escritorio](capturas/piloto-spartan/piloto-dashboard-escritorio-claro.png) · [Móvil](capturas/piloto-spartan/piloto-dashboard-movil-oscuro.png) |
| Aplicaciones | La búsqueda trabaja sobre las aplicaciones habilitadas del tenant. Conserva logo, descripción, destino canónico, `tenant_hint` y `correlation_id`. La tabla móvil desplaza su contenido dentro de la región. | [Escritorio](capturas/piloto-spartan/piloto-aplicaciones-escritorio-claro.png) · [Móvil](capturas/piloto-spartan/piloto-aplicaciones-movil-oscuro.png) |
| Mi cuenta | Diez campos con `HlmInput` y sus etiquetas. Se verificó identificación de solo lectura, valores nulos vacíos, tamaño táctil, guardado y respuesta de error. | [Escritorio](capturas/piloto-spartan/piloto-cuenta-escritorio-claro.png) · [Móvil](capturas/piloto-spartan/piloto-cuenta-movil-oscuro.png) |
| Equipo | El diálogo compartido de ADR-0026 enfoca Cancelar. Cancelar y Escape devuelven el foco y no envían la baja. Aceptar ejecuta una sola baja en la API del portal. | [Escritorio](capturas/piloto-spartan/piloto-equipo-escritorio-claro.png) · [Móvil](capturas/piloto-spartan/piloto-equipo-movil-oscuro.png) |
| Navegación y perfil | El layout recibe enlaces filtrados por permisos del producto. Se verifica el enlace activo, el ciclo de foco y Escape en móvil, el foco del encabezado al navegar y la selección de tenant desde el menú de perfil. | [Escritorio](capturas/piloto-spartan/piloto-navegacion-escritorio-claro.png) · [Móvil](capturas/piloto-spartan/piloto-navegacion-movil-oscuro.png) |

Se instaló `bigso-ui-maia-piloto.tgz` desde el lockfile. Pasaron `npm run check` del consumidor (arquitectura, lint, tipos, 6 pruebas unitarias y compilación), 40 pruebas de biblioteca y 50 recorridos Chromium (16 del portal y 34 de regresión de la referencia). El paquete y las versiones exactas constan en la [matriz de compatibilidad](../compatibilidad.md).
