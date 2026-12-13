# Runbook de componentes Bigso UI

Aplicación Angular standalone de desarrollo, separada del paquete publicable. Usa Angular CLI 22.3.0 y presenta el catálogo oficial Spartan `v1.11.2` con Foundations Bigso y el estilo Luma. Incluye las 65 fichas, 524 demostraciones diferidas, contratos Brain/Helm, snippets y enlaces de fuente. No requiere Storybook ni otro framework de catálogo.

Usar Node 22.22.3. En esta carpeta ejecutar `npm ci --ignore-scripts` y `npm run build`. Para explorar, `npm start -- --port 44522` y abrir `http://localhost:44522/?demo=runbook`. El catálogo permite buscar y navegar por grupo/componente, explorar demos, ver código de uso y consultar APIs Brain/Helm. El selector alterna entre claro y oscuro. `?demo=clients` conserva el CRUD; `?demo=surfaces` muestra Card/Badge/Alert, `?demo=blocks` el arnés controlado y `/` los controles previos. Cada demo usa datos locales.

Las dependencias UI/tokens se instalan desde los tarballs de prueba en `../../artifacts`. No hay imports internos ni alias a las fuentes. El consumidor de verificación externo se mantiene separado. Esta aplicación, los artefactos y las herramientas de prueba no forman parte de npm pack de la biblioteca.

La UI recibe filas, estado y configuración y emite intenciones. La aplicación mantiene clientes ficticios, filtros/orden/página y borradores. Para personalizar el punto de partida cambiar identidad y navegación, reemplazar initialClients y conectar las intenciones a servicios de producto fuera de la biblioteca. Las pruebas no autorizan publicación, migración del piloto ni producción.

## Preparación reproducible

Desde la raíz de la biblioteca, con Node 22.22.3 y el repositorio `bigso-design-system` vecino (o `BIGSO_DESIGN_SYSTEM_DIR` apuntando a él):

```sh
node scripts/preparar-artefactos-p0.mjs tokens
npm ci --ignore-scripts
npm test
npm run build
node scripts/preparar-artefactos-p0.mjs ui
cd apps/p0-demo
npm ci --ignore-scripts
npm run build
```

El primer paso genera tokens desde la fuente canónica y verifica su sincronización. El segundo empaquetado usa el build de la biblioteca. Los tarballs son locales y no se publican.
