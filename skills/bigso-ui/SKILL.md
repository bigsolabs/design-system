---
name: bigso-ui
description: Componer interfaces Angular Bigso con el catálogo P0 y las APIs públicas instaladas. Usar para shells, formularios y colecciones Bigso; no sustituye decisiones de producto.
---

Consulta `docs/catalogo-p0-generado.json` y `docs/catalogo-p0.md` del sistema antes de elegir layout, bloques y componentes. El catálogo distingue APIs existentes de composiciones y pendientes. Comprueba los exports y versión instalados; nunca inventes imports.

Usa `@bigso/ui` y `@bigso/tokens`, Spartan Luma, Lucide y roles de color de brand. El producto aporta rutas, datos, permisos y servicios. En productos generales se permiten componentes propios; respeta ADR-0020 en el piloto. No promociones ni publiques componentes por cuenta propia.

Para colecciones usa `BigsoAdminLayoutComponent`, `BigsoPageHeaderComponent`, `BigsoFilterToolbarComponent` y `BigsoDataTableComponent`. El host filtra el dataset completo, ordena, pagina y atiende eventos. Los diálogos usan `HlmDialogImports`, foco seguro para destrucción y cancelación sin mutación. Verifica estados vacío, sin resultados, carga y error, responsive, temas, teclado y contraste.

Instala el paquete real y comprueba CSS en producción. Ejecuta build, pruebas relevantes y reporta explícitamente APIs ausentes o evidencia no disponible. Las piezas del candidato local no son release estable ni están publicadas.

Para construir o revisar una colección CRUD, sigue [referencia-crud.md](referencia-crud.md). Sus verificaciones son necesarias antes de declarar completo el ejemplo.
