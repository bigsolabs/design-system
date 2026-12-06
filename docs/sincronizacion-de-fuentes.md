# Sincronización de fuentes derivadas

La fuente normativa es el directorio `brand` definido en ADR-0003. `inputs/baseline/` contiene copias de lectura para construir y revisar Bigso Design System; no es una fuente editable independiente.

## Actualizar copias

Desde la raíz de este repositorio:

```sh
npm run sync:baseline
```

Por defecto, la herramienta busca `brand` en el directorio padre de este repositorio, que corresponde a la disposición local de trabajo. En otros checkouts, indica la ruta del directorio fuente:

```sh
npm run sync:baseline -- --source /ruta/a/brand
```

La sincronización usa una lista explícita de contrato, especificación, changelog, generador, instrucciones y logotipos. No copia `theme.css`: es una salida generada, no la definición normativa.

## Comprobar deriva

Antes de generar tokens, revisa que las copias derivadas estén al día:

```sh
npm run sync:baseline:check
npm run tokens
npm run tokens:check
```

En un checkout fuera de la disposición local, agrega `--source /ruta/a/brand` también al comando de sincronización. Si hay diferencias, sincroniza primero; no ajustes las copias a mano. Registra la versión o revisión de fuente y los cambios derivados en el inventario y changelog del repositorio cuando se formalice su versionado.

## Límites

- El generador `tools/build-tokens.mjs` transforma el contrato; no reemplaza ni modifica la fuente normativa.
- El CSS producido en `dist/tokens.css` no se edita manualmente.
- Las aplicaciones consumidoras reciben sus propios artefactos derivados; su actualización y verificación se documenta por separado.
