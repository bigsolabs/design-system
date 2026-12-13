# C13/C14/C27 — Card, Badge y Alert Luma

Fecha 2026-12-11, America/Bogota. Candidato aislado, sin migrar piloto ni biblioteca central.

Card conserva la receta Luma con encabezado/cuerpo/pie opcionales, radio 26 px, superficie no interactiva por defecto y acción explícita en footer. El alias histórico BigsoMaiaCardImports sigue compilando.

BigsoBadgeComponent reutiliza HlmBadge y añade tone neutral/success/warning/error. Conserva proyección de texto. Solo adapta colores mediante roles canónicos badge-default y feedback-surface/text. No define radios propios.

BigsoNoticeComponent reutiliza HlmAlert. Conserva tone y contenido, añade title, action y announcement auto/off. Error anuncia alert/assertive, otros estados dinámicos status/polite. Un aviso informativo inicial puede desactivar el anuncio. La acción textual se proyecta en una fila con wrap debajo del contenido para evitar que el slot absoluto para iconos de la receta solape un botón textual en móvil. Se registra como adaptación EX03, conservando la geometría exterior Luma. Las superficies y textos usan exclusivamente tokens de brand (EX01).

Pasaron ocho recorridos Chromium en 375/768/1024/1440 × 1000, claro/oscuro, reduced motion. Se comprobaron slots, superficie sin tabindex, acción por Enter, ocho pares cromáticos por caso, semántica de anuncios y reintento sin solapamiento. Contraste mínimo calculado 4.84:1, incluyendo composición de fondos transparentes. Pasaron build completo, consumidor de producción sin advertencias CSS y 41 unitarias. Las antiguas comprobaciones estáticas de radios de Badge se ajustaron para no exigir geometría corporativa que ADR-0032 sustituye por Luma.

[Prueba](luma-superficies/surfaces.spec.cjs), [resultados](luma-superficies/surfaces-resultados.json), [unitarias](luma-superficies/tests-surfaces.log), [build](luma-superficies/consumer-build-surfaces.log), [pack](luma-superficies/pack-surfaces.json), [móvil oscuro](luma-superficies/surfaces-375-dark.png), [escritorio claro](luma-superficies/surfaces-1440-light.png).

Contrato funcional automatizado verificado en candidato. No declara estabilidad, revisión humana final ni conformidad con lector de pantalla. Las fuentes finales se conservan también en el siguiente archivo de candidato completo para bloques/CRUD.
