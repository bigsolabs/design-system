# `@bigso/tokens`

Paquete CSS independiente de framework para los tokens corporativos de Bigso. El contrato vigente en `/Users/cmontes/BIGSO/brand` es la fuente normativa; `dist/tokens.css` se genera durante el build del paquete y no debe editarse manualmente.

## Uso

Para consumir los tokens corporativos genéricos, importa esta hoja una vez:

```css
@import "@bigso/tokens/tokens.css";
```

La hoja define tokens base, `.light`, `.dark` y la preferencia de sistema. El producto anfitrión elige si ofrece tema oscuro y cómo aplica sus clases de tema; este paquete no persiste ni cambia la preferencia global.

Para una aplicación Bigso basada en Spartan, puedes elegir la hoja completa `spartan-bigso.css`. Esta incluye los tokens corporativos y los nombres semánticos que Spartan espera, con sus valores Bigso resueltos en el mismo artefacto:

```css
@import "@bigso/ui/spartan/luma.css";
@import "@bigso/tokens/spartan-bigso.css";
```

Carga el preset de Tailwind/Spartan antes de sus utilidades, de acuerdo con la guía oficial de integración. La hoja `spartan-bigso.css` también proporciona los tokens `--color-*` para estilos corporativos existentes. Elige una de las dos hojas de tokens: no importes `tokens.css` junto con `spartan-bigso.css`.

El tema expresa los valores Bigso predeterminados. Los cambios de color por usuario o tenant en runtime no forman parte de esta versión; el formato CSS permite sobreescribir propiedades semánticas después, y esa capacidad se diseñará y validará cuando sea un requisito.

No cargues en paralelo el CSS generado localmente desde otra copia del contrato: produciría definiciones duplicadas y podría cambiar el orden de la cascada.

## Estado

`0.0.0-local` identifica el tarball de integración local; no es la versión pública inicial. El paquete no está publicado. La publicación requiere checklist y autorización ejecutiva específica conforme a ADR-0016.
