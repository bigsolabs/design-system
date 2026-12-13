# Catálogo Bigso Design System

Aplicación de referencia estática para explorar el catálogo de componentes Spartan con Luma y tema Bigso, componentes de superficie, Blocks y Layouts. Es un consumidor de `@bigso/ui` y `@bigso/tokens`; no forma parte de los paquetes npm.

La portada abre el catálogo de componentes. Usa `?demo=spartan` para las demostraciones oficiales de Spartan, `?demo=surfaces` para superficies Bigso, `?demo=blocks` para Blocks y `?demo=layouts` para Layouts. La aplicación usa datos locales, sin CRUD, servicios de producto, autenticación ni datos protegidos.

## Ejecutar desde la raíz

Con Node 22.22.3:

```sh
npm run sync:baseline:check
npm run tokens
npm run build --prefix packages/tokens
npm ci --prefix packages/ui-angular --legacy-peer-deps
npm run build --prefix packages/ui-angular
npm ci --prefix apps/catalog --legacy-peer-deps
npm run build --prefix apps/catalog
npm start --prefix apps/catalog -- --port 44522
```

Abre `http://localhost:44522/`. La compilación pública usa `--base-href /design-system/`; GitHub Actions publica el resultado en GitHub Pages.
