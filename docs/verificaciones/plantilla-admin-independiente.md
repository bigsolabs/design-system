# Plantilla administrativa en un consumidor independiente

El código de partida está en `mi-bigso-frontend/templates/admin`. El artefacto `mi-bigso-frontend/dist/bigso-admin-starter-0.0.0.tgz` contiene fuentes y configuración Angular para un proyecto autónomo. SHA-512 del archivo en formato SRI `sha512-ySv3dp1x3cjgkQ61JFe1yeH/jhPjGwmT4WyUJDvvn0M3psuN/OJHgXrK2RbxQlLICdmvvxgKCQ7vfxx2YEf/Mw==`.

Se extrajo el archivo en un directorio nuevo fuera de los repositorios. Con Node 22.22.3 se instalaron los dos tarballs locales mediante npm con resolución normal de peers, se creó el lockfile y pasó el build de producción. El consumidor usa Angular 22.3.0, incluidas Forms y CDK, Tailwind 4.3.5 y la combinación Maia registrada para [operaciones de comercio](../compatibilidad.md). El tarball de UI usado lleva el nombre `bigso-ui-maia-plantilla.tgz`, SRI `sha512-iEYZXQxmEvog6r85xa6g+WAvfIGaCaMRYJ+/Xomo9hBPhOxFf2avpLX3Ym70VyRUxa7qpdMOuvkTgSywiIwImg==`.

Se ejecutó `scripts/verify-admin-template.mjs` desde el frontend contra el consumidor en localhost. En Chromium comprobó inicio, navegación al listado, reducción de filas al filtrar y alta de un registro mediante el formulario. En móvil verificó el enlace de 44 px, el primer foco al abrir el panel y la vuelta al botón tras Escape. Ambos tamaños comprobaron el ancho de la página con movimiento reducido.

| Pantalla | Chromium 1440×900 claro y 375×812 oscuro |
|---|---|
| Inicio | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/plantilla-admin/inicio-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/plantilla-admin/inicio-movil-oscuro.png) |
| Listado con búsqueda | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/plantilla-admin/listado-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/plantilla-admin/listado-movil-oscuro.png) |
| Formulario | [Escritorio](../propuestas/tailadmin-angular-reference/screenshots/plantilla-admin/formulario-escritorio-claro.png) · [Móvil](../propuestas/tailadmin-angular-reference/screenshots/plantilla-admin/formulario-movil-oscuro.png) |

Para comprobar la personalización se cambió la organización y el nombre del panel en la copia independiente. Se quitó el área `nuevo` de su configuración. El build siguió pasando, el nombre nuevo se mostró, desapareció el enlace de alta y una visita a `/nuevo` regresó a Inicio mediante el guard de ejemplo. El listado siguió accesible. La configuración de la prueba volvió a sus valores de origen.

Las instrucciones de instalación, alcance del guard de muestra, actualización y propiedad del código quedan en el README de la plantilla. Esta verificación acredita el consumidor independiente. Las cinco composiciones de producto de `mi-bigso-frontend` se documentan por separado.

## Verificación final del sidebar

El artefacto vigente es `mi-bigso-frontend/dist/bigso-admin-starter-0.0.0-sidebar-final.tgz`, con SRI `sha512-vh1yovHwVdaSXNB4Yv7HMBKVhmbU8JCF7CP6ytBcsI/lMDSQNT5fBK31GEiqUn3u7mYn1vYPwFwWjOtvCZb4mA==`. Se extrajo en un directorio independiente, se instaló `bigso-ui-maia-sidebar-final.tgz` con resolución normal de peers y se compiló con Node 22.22.3.

El recorrido confirmó la superficie canónica en escritorio, el enlace activo, el ocultamiento accesible y el retorno del foco con el atajo de Spartan. En móvil confirmó apertura, foco y Escape. El listado, la búsqueda y el formulario completaron la regresión. [Escritorio](capturas/plantilla-sidebar/inicio-escritorio-claro.png) · [Móvil](capturas/plantilla-sidebar/inicio-movil-oscuro.png).
