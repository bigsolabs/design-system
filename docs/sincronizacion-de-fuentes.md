# Sincronización de fuentes derivadas

La fuente normativa es el directorio `brand` definido en ADR-0003. `inputs/baseline/` contiene copias de lectura para construir y revisar Bigso Design System; no es una fuente editable independiente.

## Actualizar copias

Desde la raíz de este repositorio, usa el flujo completo después de actualizar la fuente `brand`:

```sh
npm run sync:design-system
```

El comando sincroniza las copias, comprueba que no haya deriva, regenera los tokens y verifica la salida. Por defecto, la herramienta busca `brand` en el directorio padre de este repositorio, que corresponde a la disposición local de trabajo.

En otros checkouts, sincroniza desde la ruta explícita y luego genera/verifica tokens:

```sh
npm run sync:baseline -- --source /ruta/a/brand
npm run sync:baseline:check -- --source /ruta/a/brand
npm run tokens
npm run tokens:check
```

La actualización es explícita: el comando no observa ni modifica `brand` automáticamente. Revisa y registra en Git los cambios derivados junto con la revisión de la fuente y el changelog correspondiente.

La sincronización usa una lista explícita de contrato, especificación, changelog, generador, instrucciones y logotipos. No copia `theme.css`: es una salida generada, no la definición normativa.

## Comprobar deriva

Antes de generar tokens, revisa que las copias derivadas estén al día:

```sh
npm run sync:baseline:check
npm run tokens
npm run tokens:check
```

En un checkout fuera de la disposición local, agrega `--source /ruta/a/brand` también al comando de sincronización. Si hay diferencias, sincroniza primero; no ajustes las copias a mano. Registra en el commit y changelog del repositorio qué revisión de fuente se integró y qué cambios derivados produjo. El versionado del paquete se decide por separado según ADR-0016.

## Límites

- El generador `tools/build-tokens.mjs` transforma el contrato; no reemplaza ni modifica la fuente normativa.
- El CSS producido en `dist/tokens.css` no se edita manualmente.
- Las aplicaciones consumidoras reciben sus propios artefactos derivados; su actualización y verificación se documenta por separado.
