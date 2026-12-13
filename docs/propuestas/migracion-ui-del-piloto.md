# Migración de componentes visuales del piloto a Bigso UI

**Estado:** trabajo habilitado por la ampliación aceptada de ADR-0020 el 2026-12-07. **Responsable:** Carlos Montes (provisional). **Alcance:** `mi-bigso-frontend` local; sin publicación.

## Límite de propiedad

- `@bigso/ui` es dueño de controles y patrones de interfaz visuales: botones, campos, selección, casillas, paneles/tarjetas, estados, filas/listas y navegación.
- `mi-bigso-frontend` es dueño de rutas, páginas, datos, permisos, reglas de negocio y composición de pantalla.
- Una página puede ensamblar varios componentes de Bigso UI y aportar estructura/contenido semántico. No puede implementar un control o patrón visual equivalente con HTML/CSS local.
- Las piezas nuevas deben ser presentacionales y expresar eventos; la aplicación conserva la ejecución de acciones, acceso a datos y autorización.

## Inventario inicial

| Área del piloto | UI local observada | Destino de biblioteca | Responsabilidad que permanece en el producto |
|---|---|---|---|
| Shell (`layout/portal-shell.component.ts`) | Botón de menú móvil y backdrop | Integrar ambos en `BigsoSidebarComponent` o una composición de navegación exportada por `@bigso/ui` | Configuración de enlaces, permiso/filtro, navegación Angular y shell de rutas |
| Inicio de sesión (`features/auth/sign-in.component.ts`) | Botón de acceso, tarjeta y estados de error/carga | Botón, superficie de formulario y mensaje de estado de Bigso UI | Invocar proveedor de autenticación y decidir destino |
| Dashboard y páginas de producto | Botones de actualizar, paneles, tarjetas métricas, indicadores, listas y estados vacíos | Botón, panel/tarjeta, indicador de estado, estado vacío y lista/ítem de Bigso UI | Consultar servicios, elegir datos y armar jerarquía/orden de cada página |
| IAM (`features/iam/iam-pages.component.ts`) | Botones, campos, select, checkbox, fieldset, paneles, filas de equipo/roles, mensajes | Primitivas de formulario accesibles y patrones de panel/estado/lista de Bigso UI | Validación de dominio, modelos, permisos, operaciones y reglas por rol |
| Landing y referencia visual | Navegación de header ya migrada; contenido editorial y ejemplos ilustrativos | Migrar solo controles/patrones reutilizables que sean parte efectiva de la interfaz; evitar convertir ejemplos estáticos/editoriales en componentes por defecto | Narrativa, contenido, secciones, composición, anclas y ejemplos propios de la página |

El inventario se basa en inspección estática de `src/app` el 2026-12-07. No es una certificación de accesibilidad ni una lista exhaustiva de cada regla CSS; se refina durante cada grupo de migración.

## Orden propuesto de implementación

1. **Base de controles:** `BigsoButton`, `BigsoTextField`, `BigsoSelect` y `BigsoCheckbox`, con etiquetas, descripciones, errores, disabled/loading, foco y variantes de tema. **Implementado parcialmente:** botón de acceso, controles de texto/select/casilla de IAM y botones de acción no destructiva en cuenta, organización, equipo, roles, dashboard y productos migrados. Las acciones de eliminación siguen pendientes del ADR-0022.
2. **Patrones de contenido:** panel/tarjeta, indicador de estado, mensaje de alerta/estado vacío y fila/lista. `BigsoPanel` ya reemplaza los paneles de cuenta, organización, IAM, dashboard y productos. Migrar los demás patrones de contenido preservando semántica y responsive.
3. **Shell móvil:** mover el botón de apertura y backdrop del sidebar al límite de `@bigso/ui` para evitar que la aplicación reimplemente parte de la navegación visual.
4. **Enlaces y fragmentos:** completar `BigsoLink` para enlaces textuales, skip/resource y descarga; migrar todas las anclas y habilitar desplazamiento a fragmentos en Angular Router.
5. **Composición y limpieza:** retirar estilos duplicados de botones, inputs y patrones ya provistos; dejar estilos de layout de página, contenido y decoración editorial única.
6. **Cierre de fase:** actualizar catálogo y contratos; verificar build/typecheck y revisar los componentes adoptados en claro/oscuro, teclado, accesibilidad y tamaños móvil/escritorio. Actualizar lockfile con el tarball local; no publicar.

Cada etapa empaqueta `@bigso/ui` localmente antes de instalarlo en el piloto. No se cambia autenticación, APIs, permisos ni comportamiento de negocio por el hecho de mover presentación. Los componentes nuevos deben cumplir ADR-0010/13/14/15/17, checklist de accesibilidad y criterios de 44×44 px aplicables.

## Implicaciones y límites

- La interfaz del piloto pasa a depender más de Bigso UI: agregar una nueva variante requiere modificar, compilar y consumir el tarball local de biblioteca.
- A cambio, las correcciones de accesibilidad, temas y tokens quedan en un punto compartido y auditado.
- Cada extracción amplía superficie pública, pruebas, documentación, catálogo, compatibilidad y costo de mantenimiento; por eso el contrato se mantiene pequeño y no incorpora lógica de negocio.
- Los componentes extraídos son inicialmente **Piloto**. No se consideran **Compartidos** hasta demostrar uso en más de un producto y cumplir ADR-0017.
- Esta regla del piloto no restringe la opción general de componentes propios para los demás productos.
- No se publican paquetes ni se declara estable la biblioteca como consecuencia de esta migración.

## Estado

Adopción estática implementada en todas las áreas revisadas: `BigsoButtonComponent` reemplazó el botón de acceso y acciones no destructivas; campos/selectores/casillas IAM, paneles, tarjetas, indicadores, estados vacíos, avisos, filas de producto y navegación del shell usan componentes de `@bigso/ui`. `BigsoLinkComponent` cubre todos los enlaces de landing, acceso y referencia, incluidos skip link y recursos descargables; la inspección estática ya no encuentra `<a>` nativos. La SPA conserva navegación a fragmentos gracias a `withInMemoryScrolling({ anchorScrolling: 'enabled' })`. La lógica, modelos, textos y composición permanecen en el producto; métricas conservan icono/texto/distribución como composición sobre `BigsoCard`, y arte editorial único permanece local. `/portal/roles` y `/portal/products` tienen evidencia previa con datos ficticios en claro/oscuro y escritorio/móvil. El typecheck y build de producción del piloto pasaron tras la última migración. Persisten dos botones destructivos sujetos a ADR-0022, ADR-0021 para los tokens del sidebar y la verificación visual/accesible completa por componente. Fase 7 abierta; no se publicó.
