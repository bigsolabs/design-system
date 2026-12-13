# Changelog

Los cambios de distribución de `@bigso/ui` se registran aquí en español y se agrupan según SemVer. Una sección **Sin liberar** no representa una versión publicada ni autoriza una publicación. La versión pública inicial se aprobará para un release concreto, según ADR-0016.

## Sin liberar

### Añadido

- `BigsoConfirmDialogComponent` como componente **Piloto** basado en `<dialog>` nativo; reemplaza las confirmaciones de retirar miembro y eliminar rol en el piloto según ADR-0026. La vista de referencia incluye una demostración interactiva.

- `BigsoSidebarComponent` y `BigsoSiteHeaderComponent` como componentes **Piloto** de `@bigso/ui`, adoptados localmente por `mi-bigso-frontend` según ADR-0020.
- `BigsoMarketingCtaSurfaceComponent` como superficie presentacional **Piloto**, con seis tokens canónicos en ambos temas y contenido proyectado desde el producto (ADR-0023).
- Adopción en el piloto del tarball de tokens aprobado por ADR-0019 junto a `@bigso/ui`; ambos son artefactos locales `0.0.0-local`, no versiones públicas.
- `@bigso/ui` requiere ahora `@bigso/tokens` como peer; el host importa el CSS de tokens una sola vez desde `@bigso/tokens/tokens.css`.
- Roles de color semánticos para el sidebar (ADR-0021), foreground de acción primaria por tema (ADR-0024) y mínimo táctil de tipografía de controles (ADR-0025).

### Corregido

- Contraste del texto secundario, los avatares y el tooltip del menú compartido en temas claro y oscuro, usando tokens semánticos del contrato. Los botones de selección de tenant y desbordamiento heredan el color de texto del componente en ambos temas. Se eliminaron fallbacks de color escritos en el CSS para que los componentes consuman el contrato cargado por el host.
- Durante operaciones pendientes, el ProfileMenu deshabilita también perfil, configuración, ayuda y desbordamiento. Al abrirse mueve el foco al primer control y anuncia el estado ocupado; las opciones de tenant usan botones nativos.
- El menú móvil del header sincroniza su estado accesible con el disclosure nativo; el clon de medición queda oculto e inerte. Se fijaron targets de navegación del header en 44 px.
- La variante destructiva ahora usa superficie, texto y borde de error con contraste en claro y oscuro (ADR-0022). El piloto la usa para `Retirar` y `Eliminar`.
- La referencia `/design-system` del piloto actualizó sus ejemplos para reflejar los ADR aceptados y pasó Lighthouse 100/100 en accesibilidad en móvil claro y escritorio oscuro. Se corrigieron rótulos de bajo contraste y nombres accesibles de enlaces.


## 2026-12-11 — Redirección P0

ADR-0031 sustituye el alcance de 92 rutas por el sistema P0 y CRUD verificable. ADR-0032 sustituye Maia por Luma con excepciones corporativas enumeradas. Catálogo exacto y objetivo finito documentados antes de implementar. No migración visual ni publicación en este cambio.

### Distribución y auditoría P0

ADR-0033 acepta catálogo y ejemplo en el repositorio UI, piloto separado y prueba independiente. Auditoría estática de los 18 componentes, ocho bloques, dos layouts, ocho convenios y doce patrones. Brechas y manifiesto de fuentes registrados. Sin movimiento ni implementación de código.

### Viabilidad Luma aislada

Cuatro recetas oficiales empaquetadas e instaladas en consumidor independiente sin legacy-peer-deps. Build de producción y ocho combinaciones Chromium de tema/ancho. Se corrigió en la prueba el radio base ausente, documentando su origen oficial. Plan de resolución por los 28 contratos C/B/L registrado. Sin migración del piloto ni cambios en la biblioteca central.

### Recetas restantes y paquete completo Luma

Candidato aislado de @bigso/ui con recetas P0 y dependencias oficiales. Build, 40 unitarias, instalación independiente/ci y diez recorridos de producción. Hashes/SRI y fuentes archivados. Advertencias CSS direccionales y contratos aún pendientes documentados. Sin migración del piloto ni modificación de biblioteca central.

### CSS, Forms y Button Luma en candidato

Resueltas advertencias CSS de Tooltip y escaneo explícito del consumidor. Field con token canónico de texto de error, Textarea redimensionable, required/aria-describedby de NativeSelect y movimiento reducido. Button usa Helm Luma con compatibilidad medium/large y aliases sm/md/lg. 41 unitarias y recorridos por sección documentados. Solo candidato aislado, sin migración central ni de piloto.

### Bloques y CRUD P0 aislados

Candidato con bloques controlados y CRUD de clientes. Ocho recorridos funcionales y 32 barridos axe sin violaciones críticas/serias finales. Aplicación de ejemplo compilada dentro de la copia del repositorio UI. Pendientes catálogo/skill, revisión manual y aceptación. Sin migración del piloto.

### Preparación de integración P0

Patch y manifiesto comparados con checkout existente sin escribirlo. Lockfile del candidato actualizado, con bloqueo de instalación estricta de biblioteca por peer de tokens local no publicado documentado. Hoja de ruta sincronizada con evidencia y gates abiertos. Piloto sin migrar.
