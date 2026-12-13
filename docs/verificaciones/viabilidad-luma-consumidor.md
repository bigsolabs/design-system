# Viabilidad Luma en consumidor independiente

Fecha 2026-12-11. Alcance autorizado: ensayo aislado y resolución documental de brechas P0, sin migrar el piloto ni modificar biblioteca central. Relacionados ADR-0031–0033.

## Resultado y límite

**Viable para la muestra probada.** Button, Input, Card y Dialog Luma generados con CLI 1.10.0 compilan en biblioteca Angular empaquetada y se consumen desde tarball en aplicación independiente. No acredita los 18 componentes, el shell, CRUD, accesibilidad completa ni disponibilidad de otras recetas. No autoriza publicar `@bigso/luma-probe`, nombre privado exclusivo de la prueba.

La biblioteca temporal utilizó herramientas ya instaladas mediante enlace a node_modules de la biblioteca existente. El consumidor tiene instalación propia desde cero, sin enlace de node_modules y sin alias de fuentes. La independencia acreditada corresponde al consumo del tarball, no a una instalación limpia del entorno de generación. El ensayo no prueba todavía el paquete completo `@bigso/ui` ni sus peers adicionales.

## Procedimiento ejecutado

1. Invocar el generador oficial de CLI 1.10.0 sobre un Tree temporal con `style: luma`, para Utils, Button, Card, Input y Dialog. No ejecutar las tareas de instalación devueltas. Conservar salida original. Esto usa el generador instalado directamente para evitar cambios automáticos de dependencias del CLI.
2. Copiar recetas a biblioteca temporal. Cambiar únicamente imports entre recetas por rutas relativas y exportarlas desde su entrada pública. Conservar licencia MIT. No cambiar geometría de recetas.
3. Compilar con ng-packagr 22.3.0 y Angular 22.3.0. Empaquetar desde dist mediante `npm pack --ignore-scripts --offline`.
4. Crear consumidor independiente con las dependencias exactas del baseline y el tarball de prueba. Tokens empaquetados desde el artefacto del consumidor histórico, no regenerados del YAML en este ensayo. No se afirma ausencia de deriva canónica por este paso.
5. Ejecutar `npm install --ignore-scripts --offline --no-audit --no-fund` sin `--legacy-peer-deps` ni `--force`. Se instalaron 317 paquetes. `npm ls` de peers inspeccionados terminó con código cero.
6. Compilar consumidor en producción. Escanear clases con `@source` apuntando al FESM del paquete instalado. Mantener alias cromáticos derivados de tokens, sin remapear la escala de radios corporativa.
7. Servir el build estático y probar Chromium en 375/768/1024/1440 × 900, temas claro/oscuro y preferencia de movimiento reducido. Consultada Modern Web Guidance para nombres, foco y cierre, conservando el comportamiento Brain aprobado.

## Hallazgo y corrección dirigida

La primera comprobación encontró `border-radius: 0px` en Card. El preset calcula radios desde `--radius`, que desapareció al retirar los remapeos corporativos. Se definió la base de `0.625rem` del generador de temas instalado (`src/generators/theme/libs/colors.js`) y se repitió el build/recorrido. No es un valor corporativo nuevo ni una aproximación inventada a Luma. La tarjeta resultó en 26 px por la fórmula oficial `radius-4xl = radius × 2.6`.

El ensayo registra los estilos tras resolver el cambio de tema. Una lectura inmediata al cambiar clase capturaba el color anterior durante la transición, por eso la prueba espera igualdad entre las superficies de tarjeta y diálogo antes de registrar medidas.

## Resultados comprobados

- Build de biblioteca y AOT/producción del consumidor completos.
- Paquete instalado por tarball con entrada pública y tipos reales. SRI en [probe-pack.json](luma-consumidor/probe-pack.json).
- Clases de paquete presentes y efectivas en CSS de producción: radio de Card 26 px y sombra distinta de none.
- Superficies de Card y Dialog blancas en claro y `rgb(2, 6, 23)` en oscuro en las ocho combinaciones.
- Dialog accesible visible, foco dentro al abrir por Enter, Escape y retorno al disparador.
- Sin errores pageerror ni overflow horizontal global en esos escenarios.
- Capturas revisadas de diálogo móvil oscuro. No se certificó contraste, lector de pantalla, targets de todos los controles ni supresión de todas las animaciones. La muestra aumenta botones/input a 44 px como adaptación EX03. El botón de cierre de receta aún requiere auditoría de target.

## Evidencia reproducible

[Resultados](luma-consumidor/resultados.json), [build](luma-consumidor/consumer-build.log), [peers](luma-consumidor/peers.json), [fuentes y tarball](luma-consumidor/fuentes-prueba.tar.gz), [script de navegador](luma-consumidor/prueba.cjs), [manifiesto SHA-256](luma-consumidor/manifest.json), [móvil oscuro](luma-consumidor/luma-375-dark.png), [escritorio claro](luma-consumidor/luma-1440-light.png).

Extraer fuentes a un directorio temporal. Desde biblioteca, instalar las herramientas de build del baseline, compilar y empaquetar dist. Desde tokens, empaquetar. Desde consumidor, `npm ci --ignore-scripts` usando su lockfile y los tarballs relativos, luego `npm run build`. Servir `dist/admin-starter/browser`. El script registrado usa Playwright instalado en el checkout para esta ejecución, debe configurarse su resolución en otro equipo. No presenta esos paths locales como instrucciones portables completas.

El entorno original se conserva en `/private/tmp/bigso-luma-viabilidad`. El archivo de evidencia permite reconstruir las fuentes sin depender de la duración de ese directorio. Los scripts y tarballs son evidencia experimental, no implementación de producto alojada en el repositorio de definiciones.

## Puerta G1

La viabilidad técnica del mecanismo Luma queda acreditada para las cuatro recetas. Permanecen pendientes el cotejo de nuevas recetas P0, sus dependencias/licencias, selección de herramienta de catálogo y el build del paquete completo. El siguiente trabajo debe seguir el [plan de resolución P0](../propuestas/resolucion-brechas-p0.md). No reabrir la elección Luma ni ampliar a otras pantallas.
