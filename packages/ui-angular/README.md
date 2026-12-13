# @bigso/ui

Biblioteca Angular local de componentes de interfaz Bigso. La prueba corre en `mi-bigso-frontend`; el paquete no se ha publicado.

## Construir para el piloto

```sh
npm run build
npm pack --pack-destination dist
```

Desde la raíz de `mi-bigso-frontend`, instalar el tarball local junto con el paquete de tokens aprobado:

```sh
npm install ../@bigso/ui-angular/dist/bigso-ui-0.0.0-local.tgz \
  ../brand/bigso-design-system/dist/adr-0019-body-muted/bigso-tokens-0.0.0-local.tgz
```

La compatibilidad se limita al baseline probado, registrado en la matriz de Bigso Design System. No se afirma soporte general para otras versiones de Angular, Tailwind, Spartan, RxJS o `@ng-icons`.

## Componentes exportados

Todos son standalone y presentacionales. La aplicación host conecta datos y acciones; las rutas, permisos y reglas de negocio permanecen en el host.

Los Layouts compositivos disponibles también son standalone; su API, regiones proyectadas y ejemplo están en [`docs/layouts-api.md`](docs/layouts-api.md). Incluyen Application Shell, Dashboard, Collection / CRUD, Entity Detail, Master–Detail, Settings, Authentication, Wizard, Workspace, Documentation y Marketing. La referencia local se abre en `/?demo=layouts`.

- `BigsoButtonComponent` (`bigso-button`): `variant` primary/secondary/ghost, `size` medium/large, `fullWidth`, `disabled`, `loading`, `ariaLabel`, `ariaExpanded` y `ariaControls`. Acepta contenido final marcado como `bigsoButtonEndIcon`; las acciones se conectan al evento DOM `click`. La variante destructiva no está expuesta hasta resolver el contraste en el contrato canónico.
- `BigsoTextFieldComponent` (`bigso-text-field`): `id`, `label`, `value/valueChange`, `type`, autocompletado, placeholder, ayuda, error, disabled, read-only, required y etiqueta visualmente oculta. Asocia automáticamente etiquetas, errores y ayuda al input nativo.
- `BigsoSelectComponent` (`bigso-select`): `id`, `label`, opciones tipadas, `value/valueChange`, placeholder, ayuda/error, disabled, required y etiqueta visualmente oculta. Mantiene la semántica y teclado del `<select>` nativo.
- `BigsoCheckboxComponent` (`bigso-checkbox`): `id`, `checked/checkedChange`, `indeterminate/indeterminateChange`, disabled, ayuda y error. Usa checkbox nativo, proyecta etiqueta, expone `aria-checked="mixed"` y asocia ayuda/error con `aria-describedby` y `aria-invalid`.
- `BigsoPanelComponent` (`section[bigsoPanel]`): aplica superficie, borde, radio, sombra y espaciado semánticos a una sección existente; el host conserva encabezado, contenido y lógica.
- `BigsoCardComponent` (`article[bigsoCard]`): superficie canónica `card-default`, con 24 px de padding derivado de tokens, borde, radio y elevación; el host conserva contenido y composición.
- `BigsoIconTileComponent` (`bigso-icon-tile`): contenedor decorativo tokenizado para iconos o iniciales; tamaños pequeño/mediano, compatible con claro/oscuro y oculto al árbol accesible.
- `BigsoEmptyStateComponent` (`div[bigsoEmptyState]`): presenta contenido de estado vacío con semántica de estado y tokens de superficie/texto.
- `BigsoStatusComponent` (`bigso-status`): insignia de estado `success`, `warning`, `error` o `info`; recibe el texto por proyección y expone anuncios accesibles.
- `BigsoNoticeComponent` (`bigso-notice`): contenedor de información, éxito, advertencia o error con región viva semántica; la aplicación conserva condición y mensaje.
- `BigsoLinkComponent` (`bigso-link`): ancla nativa con `href`, variantes primary/secondary/quiet y forma rounded/pill. Las rutas internas usan Angular Router para navegación SPA y conservan `href`; destinos externos, descargas y clics con modificadores mantienen el comportamiento nativo. La página host define el destino.
- `BigsoProductLinkComponent` (`bigso-product-link`): fila de producto con `href`, `name`, `description`, `logoUrl` opcional y `target` opcional. Usa navegación SPA para rutas internas y conserva navegación nativa para enlaces externos.
- `BigsoProfileMenuComponent` (`bigso-profile-menu`): identidad, selección de tenant, navegación de perfil/ayuda y solicitudes de cierre de sesión.
- `BigsoSidebarComponent` (`bigso-sidebar`): recibe `items: BigsoSidebarItem[]`, `tenantInitials`, `tenantName`, `tenantRole`, `open`, `navigationLabel`, `footerLabel` y `footerBrand`; emite `closeRequested`. La aplicación filtra los enlaces según permisos y determina sus rutas.
- `BigsoSiteHeaderComponent` (`bigso-site-header`): recibe `BigsoSiteHeaderConfig` con marca, navegación, acción, variante y tamaños; ofrece navegación compacta en móvil y colapso al desplazar cuando la configuración lo permite.

`BigsoSidebarComponent` no consulta permisos ni servicios. `BigsoSiteHeaderComponent` no contiene rutas de producto ni toma decisiones de negocio; la configuración pertenece a la pantalla host.

## Tokens y temas

Los consumidores que usan solo tokens Bigso cargan una vez `@bigso/tokens/tokens.css`. Para componentes Spartan con Luma, usa el tema autónomo descrito más abajo. Los componentes usan propiedades semánticas y no distribuyen otra copia de los tokens. Los tokens compartidos incluyen roles para sidebar y ambos esquemas. El fondo oscuro del sidebar en claro y oscuro es una decisión corporativa vigente conforme a ADR-0021. Cada producto decide si ofrece una experiencia completa en modo oscuro.

## Accesibilidad

- Controles táctiles de al menos 44 px.
- Foco visible, navegación semántica y movimiento reducido.
- El sidebar pasa a diálogo modal mientras se abre como drawer en móvil; su backdrop pertenece al componente, admite Escape y conserva el foco dentro.
- El host cierra el sidebar y restaura el foco después de navegar.
- El menú móvil del header usa `details`/`summary` nativos y cierra al elegir un enlace.

No publicar, declarar un componente estable ni cambiar otros consumidores sin el gate ejecutivo aplicable.


## Tema Spartan Bigso

`@bigso/tokens` ofrece el tema corporativo Spartan como hoja autónoma. Importa la base Luma oficial intacta y después los valores Bigso predeterminados, antes de las utilidades de Tailwind:

```css
@import "@bigso/ui/spartan/luma.css" layer(spartan-themes);
@import "@bigso/tokens/spartan-bigso.css" layer(spartan-themes);
```

No importes también `@bigso/tokens/tokens.css`: el tema autónomo ya contiene los tokens corporativos y las variables semánticas Spartan con valores Bigso resueltos. La hoja mantiene la geometría y escala de espacio del preset Luma; `--radius: 0.625rem` es la base requerida por el preset oficial. Overrides de color por usuario o tenant quedan fuera del alcance actual y podrán definirse como una capa futura de propiedades semánticas.
