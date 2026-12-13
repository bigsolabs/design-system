# Lista de verificación de distribución de Bigso Tokens

Aplicar esta lista a cada artefacto candidato de `@bigso/tokens`. Se puede construir y revisar sin publicar. La publicación requiere autorización ejecutiva específica conforme a ADR-0016 y ADR-0018.

- [ ] Registrar versión y hash/revisión del contrato fuente vigente en `brand`.
- [ ] Confirmar sincronización del baseline y generación reproducible de CSS desde el contrato, sin edición manual del resultado.
- [ ] Confirmar que el tarball incluye `dist/tokens.css` y `dist/spartan-bigso.css`, y exporta `@bigso/tokens/tokens.css` y `@bigso/tokens/spartan-bigso.css`.
- [ ] Verificar que `spartan-bigso.css` se genera desde el contrato, contiene valores Bigso resueltos para roles Spartan y cubre `.light`, `.dark` y preferencia del sistema.
- [ ] Verificar `:root`, `.light`, `.dark` y `prefers-color-scheme`; las clases explícitas deben prevalecer sobre la preferencia del sistema.
- [ ] Instalar el tarball real en un consumidor de verificación limpio y registrar versiones exactas.
- [ ] Confirmar que el import global se conserva en el build de producción y que el CSS no se duplica.
- [ ] Verificar los tokens/componentes compartidos en claro y oscuro; cada producto decide si activa dark mode global.
- [ ] Actualizar la matriz de compatibilidad y el changelog propio de tokens.
- [ ] Revisar SemVer e identificar impactos de cambios de valor o semántica.
- [ ] Revisar disponibilidad del nombre y registro destino si se prepara publicación.
- [ ] Obtener aprobación ejecutiva específica para paquete, versión, artefacto y destino antes de publicar.

La aprobación general del canal npm público no marca la última verificación ni autoriza publicar.
