# Matriz de compatibilidad

La matriz representa combinaciones realmente verificadas de Bigso UI con un consumidor. La compatibilidad declarada en `peerDependencies` no sustituye estas verificaciones. ADR-0014 limita el soporte actual al baseline siguiente.

| Consumidor | `@bigso/ui` | Fuente/artefacto de tokens | Angular consumidor / Router | Tailwind CSS | Spartan Brain | Spartan CLI | `@ng-icons` (core / repertorio) | RxJS | Build biblioteca | Node de build | Resultado |
|---|---:|---|---:|---:|---:|---:|---:|---:|---|---:|---|
| `mi-bigso-frontend` (piloto local, registro histórico) | `0.0.0-local` (tarball; SRI `sha512-QZhV/QwZ/m/BBX4K7MR4BPk9LQuncpQmLn6Hz4Mg+R/JrE4BWWPYG4A7fA1SRCUIsyct4rAG9B7Y77Ib9bD6GA==`) | `@bigso/tokens@0.0.0-local`; SRI `sha512-CWWSubSYQ5Lk1JNl+ffCvpfDDnYkXJXkHayyQcBSklCxcW5PQ19jdn3MmWj1uE7eOzNzcFAL1V7uaCqEioeThg==`; contrato brand v2.3 | 22.3.0 / 22.3.0 | 4.3.5 | 1.11.2 | 1.10.0 | 29.10.0 / Heroicons 29.10.0 | 7.8.2 | Angular 22.3.0, ng-packagr 22.3.0, TypeScript 6.0.3 | 22.22.3 | Biblioteca, consumidor y suite de confirmación validados con ese artefacto. |
| `mi-bigso-frontend` (referencia de comercio, 10 dic.) | `bigso-ui-maia-comercio.tgz`; SRI `sha512-6xWFn/wUxZJnnCwTT51SuCkK0xe8DJVdBtmGND9MBCdpWive23ZpKqBY5UtBMOWY2V9zTja7siTxzahFphoP6w==` | Mismo tarball de tokens de v2.3 indicado en el registro histórico | 22.3.0 / 22.3.0 | 4.3.5 | 1.11.2 | 1.10.0 | 32.0.0 / Lucide 32.0.0 | 7.8.2 | Angular 22.3.0, ng-packagr 22.3.0, TypeScript 6.0.3 | 22.22.3 | Build y 40 pruebas de biblioteca. Check del consumidor y dos escenarios Chromium de la referencia. TanStack Charts y su adaptador Angular 0.16.0. [Evidencia](verificaciones/referencia-spartan-maia.md#resumen-de-comercio). |

## Candidato P0 Luma aislado — 2026-12-11

`@bigso/ui@0.0.0-local`, SRI `sha512-iazztqCMjlAoCrt01v7yz5O1isLGMxexCCYDKx0az5RtJ8saf04vdP9Wz6hYNvM2jmJC5iwKDYBxmP5fzi9e8w==`, está instalado solo en el consumidor temporal P0 Luma. Añade peer Angular Forms 22.3.0. Conserva Angular/CDK 22.3.0, Brain 1.11.2, CLI 1.10.0, Ng Icons/Lucide 32.0.0 y Tailwind 4.3.5. Pasaron build completo, 40 unitarias, instalación/ci sin legacy-peer-deps y diez recorridos de producción. [Evidencia y advertencias](verificaciones/luma-paquete-completo.md). No reemplaza el artefacto del piloto, no declara P0 completo y no autoriza publicación.

## Regla para ampliar el soporte

La [verificación de los once dashboards](verificaciones/referencia-spartan-maia.md#dashboards) conserva Angular 22.3.0, Brain 1.11.2, Tailwind 4.3.5, Ng Icons 32.0.0 y TanStack 0.16.0. Añade Embla 8.6.0, Embla Angular 22.0.0 y Embla Reactive Utils 8.6.0. El artefacto instalado es `bigso-ui-maia-dashboards-v2.tgz`, SRI `sha512-wixrtWs7s6RtCOysGmIwmYpzVPg31KQNEDGm7yXIOQEjFs8bzksjeHDbdEeoUs6yXdDP47wlRtP8w0QpENdHeA==`. El consumidor compiló con esa combinación y pasó los 22 recorridos de referencia en Chromium.

La [verificación de operaciones de comercio](verificaciones/referencia-spartan-maia.md#operaciones-de-comercio) conserva esa combinación con `bigso-ui-maia-operaciones.tgz`, SRI `sha512-yXTdlQEamSVlWPe9fSVKYCi/4JvuVr6XA9uSeVAh+oVj10jkAMgyAxsXdRjYzlB3cZl6M/AMzG3Pu3cDnUjL/A==`. Pasaron el build, las 40 pruebas de biblioteca, las seis del consumidor y los 34 recorridos Chromium de la referencia.

El artefacto posterior `bigso-ui-maia-plantilla.tgz` conserva las versiones y ajusta la navegación compartida. Se verificó el build y la suite de referencia de 34 recorridos con el frontend, y además instalación limpia, build y recorridos en un [consumidor independiente](verificaciones/plantilla-admin-independiente.md). Su SRI es `sha512-iEYZXQxmEvog6r85xa6g+WAvfIGaCaMRYJ+/Xomo9hBPhOxFf2avpLX3Ym70VyRUxa7qpdMOuvkTgSywiIwImg==`.

`bigso-ui-maia-piloto.tgz` mantiene la misma combinación de versiones. Su SRI es `sha512-ODF1A3O2bZzhwIUt39oj8FjuSMCZqoqMz3XaqFVJg9g4knYtCOMxRo6bgGsh9FPiQkhEMe3Nv6azXyZ4ouEX8w==`. Se instaló en `mi-bigso-frontend` y se verificó con `npm run check` y 50 recorridos Chromium. [Composiciones verificadas](verificaciones/alcance-piloto-spartan.md#resultados-del-10-de-diciembre-de-2026).

`bigso-ui-maia-marcos.tgz` sucede al tarball de piloto en el lockfile. Su SRI es `sha512-ZuAoP/txxyMj9v49somoOxqsAMXEtwe/Et0rSyRmHWIUgIYjhlaBhm0r1IJNV/zYBQnG2Clr3wnDc2RTfudjDg==`. Añade Collapsible de Spartan CLI 1.10.0 y la variante compacta con la misma combinación de dependencias. Pasaron `npm run check`, 40 pruebas de la biblioteca y 62 recorridos del consumidor. [Marcos verificados](verificaciones/referencia-spartan-maia.md#marcos-administrativos).

El cierre del sidebar usó `bigso-ui-maia-sidebar-final.tgz`, SRI `sha512-KOkL6Wq3vwZrZs3hHycUWmbwIe+QDSFopfRlFhmbvD6ZChyzVcnh5fsg9alzavrjXrt/X7jLmgOEzQURRbrgsw==`. Conservó las versiones anteriores. Pasaron `npm run check`, 40 pruebas de biblioteca, 64 recorridos Chromium y la verificación en un consumidor nuevo de la plantilla. [Cierre del sidebar](verificaciones/referencia-spartan-maia.md#cierre-del-sidebar).

La sección de gráficas y mapas usó `bigso-ui-maia-visualizaciones-v2.tgz`, SRI `sha512-lCkZ0hT01BraoqkgwzZeNXJsWxI70GNHLmCJZ8PImHDoPLrbrr88SnDJGzcOe2wgeIJgx2mJX6ajjGsN+ch/aQ==`. Continúa con TanStack Charts 0.16.0 y su adaptador Angular 0.16.0, sin ampliar las versiones de la matriz. Pasaron `npm run check`, 40 pruebas de biblioteca y 104 recorridos Chromium. [Gráficas y mapas](verificaciones/referencia-spartan-maia.md#gráficas-y-mapas).

Antes de declarar otra versión compatible:

1. Crear o actualizar un consumidor de verificación con esa combinación.
2. Compilar `@bigso/ui` y el consumidor, y comprobar la instalación desde el artefacto empaquetado.
3. Registrar la versión exacta y el resultado en esta tabla.
4. Mantener los extremos del rango aceptado como builds de consumidor en CI.

El equipo de producto decide si su aplicación adopta globalmente el tema oscuro. La matriz solo asegura soporte claro/oscuro para los tokens y componentes compartidos de Bigso UI.

La matriz registra la versión exacta del paquete de tokens, contrato fuente y par probado con `@bigso/ui`. Solo se declara evidencia para la combinación local listada; `0.0.0-local` no es una versión pública ni fija una política de rangos.

La validación aislada de peers instalada limpiamente no amplía esta matriz de consumidor: verificó el paquete `@bigso/ui` y `@bigso/tokens` con versiones peer exactas de Angular/RxJS/Iconos, sin integrar una aplicación con Tailwind/Spartan.

El lockfile vigente consume `bigso-ui-maia-faq-v2.tgz`, SRI `sha512-xuniLFnfm5g32tBdg2miS5S9urqcAoMu7aGoqaOyrNlDcNrwm1A2gXgHEHo/Tqtm1TAC9bhopIp0OcbkrOxEjA==`. Añade Accordion Maia de Spartan CLI 1.10.0 con la misma combinación de versiones. Se verificó instalación en el checkout del piloto, tipos, `npm run check`, 40 pruebas de biblioteca y 108 recorridos Chromium de regresión, incluidos Planes y FAQ.

El consumidor actual usa `bigso-ui-maia-acciones-final.tgz`, SRI `sha512-ZPVxYoZh3JrPFybXETElPI5AImv/mrBkSkoXkMI4KBc3Q1oZtqt/2gahwKmLHNjgZSCSUwo2RQzLCMOnGMWAZA==`, con las mismas versiones de la matriz. Añade Badge y Button Group de Maia y el icono decorativo compartido. Pasaron build de biblioteca, instalación, tipos, check del consumidor y recorridos de acciones en ambos tamaños.

### Artefacto local con Spinner Maia

El consumidor de referencia usa `bigso-ui-maia-spinner.tgz`, con integridad `sha512-6ctZ9MNXESb8p+X7qkUNfbXJZfEUI/I7bISF/vnJCn346F4xbBrqK+90u0pOTkdUNvYWtpQ1id90E3WUySbwqg==`. Pasaron el chequeo completo del consumidor y dos recorridos de Listas/Carga. No amplía la matriz de versiones ni autoriza publicación.

## Candidato aislado posterior — CSS/Forms/Button

`bigso-ui-luma-p0-buttons.tgz`, SRI `sha512-d4pwMFKCP4evFIFwzj2dxvYBszftH0B0BlH+aeSzrXCMcBHenWkc8P/rwdP7T7rZk4O3Rc/AlWqAml/gsmQQ8g==`, sustituye al candidato anterior solo en el consumidor temporal. Mismas versiones. Pasaron build, 41 unitarias, npm ci sin legacy-peer-deps, ocho recorridos Forms, ocho Button/IconButton y diez regresiones. Build de consumidor sin advertencias CSS. [Evidencia y límites](verificaciones/luma-css-formularios-botones.md). No sustituye el artefacto del piloto ni certifica todo P0.
