# Skill: bigso-design

> Versión 2.3 · 29 de noviembre de 2026 · Alineada con el contrato corporativo BIGSO.

## Cuándo usar esta skill

Activá esta skill siempre que el usuario pida construir, modificar o revisar cualquier pieza de frontend para propiedades **Bigso**: el dominio oficial es `bigso.cloud` (incluye sus subdominios) y `bigso.org` es dominio de reserva, no un host de servicios. También si menciona explícitamente "Bigso", "sistema de diseño Bigso", o "DS Bigso".

Ejemplos de triggers:

- "Hacé una landing para bigso.cloud"
- "Construí el login de sso.bigso.cloud"
- "Creá un dashboard para admin.bigso.cloud siguiendo el design system"
- "Usá el DS de Bigso para este componente"
- Cualquier tarea de UI donde el usuario haya pegado o referenciado el system prompt de Bigso

## Qué hace esta skill

Antes de generar cualquier código frontend para Bigso, cargás el system prompt completo del agente de diseño. Ese documento contiene:

- Los tokens resueltos (colores light/dark, tipografía, espaciado, radios, sombras)
- Los componentes canónicos listos para copiar (botones, inputs, cards, badges, modales, tablas, etc.)
- Las reglas absolutas que nunca se violan
- El checklist de entrega
- CSS custom properties para proyectos sin Tailwind

## Cómo usarla

### Paso 1 — Leer las fuentes de referencia

Consulta `bigso-agent-system-prompt.md` y `bigso-corporate-design-system.contract.yaml` junto a esta skill. El contrato YAML es la fuente legible por máquina; el documento Markdown corporativo explica el alcance y el agente prompt reúne las reglas para implementación. Si hay discrepancias, alinea los tres archivos con el contrato y la landing corporativa vigentes antes de crear UI.

### Paso 2 — Aplicar el prompt como contexto

Tratá el contenido de `bigso-agent-system-prompt.md` como instrucciones de sistema para todo el output de frontend. El tono oficial de marca para logos y acciones es `hsl(243.4 75.4% 58.6%)` (`#4F46E5`). Usa **Wordmark compact** para conservar el nombre BIGSO en headers estrechos; usa la marca SO cuando el nombre no cabe. Glass es global y consume sus variantes claro/oscuro del contrato; no lo trates como un efecto exclusivo de la landing. Específicamente:

1. **Tokens primero**: antes de escribir una sola clase Tailwind, chequeá si existe un token para ese valor. Si existe, usalo. Nunca hardcodees colores, espaciados o radios.
2. **Componentes canónicos**: si el componente pedido existe en la sección "Componentes canónicos", copialo exactamente y solo modificá el contenido (texto, íconos). No refactorices los estilos.
3. **Reglas absolutas**: el bloque `## Reglas absolutas — NUNCA violar` es non-negotiable. Si una solución las viola, buscá otra.
4. **Controles v2.3**: consulta el contrato para checkbox, radio, switch, select nativo, acordeón, paginación y fecha nativa; no sustituyas el selector nativo por un calendario personalizado sin requerimiento.
5. **Criterios por implementación**: usa el checklist Visual, Funcional y Accesibilidad como plantilla; marca sus casillas solo después de verificar la aplicación concreta y conserva evidencia. Esos checks pendientes no son huecos del contrato.

### Paso 3 — Stack y dependencias

Siempre asumir:

- Tailwind CSS con `darkMode: 'class'`
- Lucide SVG. En Angular, usar Ng Icons como en las recetas de Spartan. El componente comunica el estado activo.
- Inter via Google Fonts (incluir preconnect en `<head>`)
- Dark mode: preferencia manual > sistema > light fallback; persiste en `localStorage` (`bigso-theme`) y refleja `.dark` o `.light` en `<html>`.

Si el proyecto no usa Tailwind, usar las CSS Custom Properties del bloque `## CSS Custom Properties`.

## Cuándo NO usar esta skill

- UI genérica sin relación con Bigso
- Proyectos donde el usuario explicitó otro design system
- Contenido puramente textual (copy, documentación) sin componentes de UI

## Referencias descargables

| Archivo                        | Propósito                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------ |
| `bigso-corporate-design-system.contract.yaml` | Contrato legible por máquina; define tokens, glass y dark mode |
| `bigso-corporate-design-system.md` | Especificación corporativa ampliada |
| `bigso-agent-system-prompt.md` | Instrucciones completas de implementación para agentes |
| `logos/bigso-wordmark-full.svg` | Wordmark completo oficial |
| `logos/bigso-wordmark-compact.svg` | Wordmark compacto oficial |
| `logos/bigso-so.svg` | Marca compacta SO oficial |

## Notas de mantenimiento

Esta skill, el prompt, el contrato YAML y el documento Markdown se versionan juntos. Al cambiar el contrato:

1. Alinear el documento Markdown y este prompt con los valores canónicos.
2. Verificar tokens globales, glass, logos y variantes dark mode en todos los archivos.
3. Actualizar versión y fecha en los cuatro documentos descargables y regenerar la copia publicada en `src/assets/design-system/sources/`.
4. Comprobar que `/design-system` describe los mismos valores y enlaces a esas fuentes.
5. Ejecutar `npm run design-system:validate` y `npm run design-system:tokens`; conservar las capturas Playwright del header de /design-system en escritorio y móvil; la página completa y la landing raíz requieren baselines propias antes de afirmar cobertura visual.
