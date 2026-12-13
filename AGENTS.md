# Reglas de trabajo

- Usa prosa breve y directa. Conserva exactos el código, los comandos, las rutas, los nombres de API y los mensajes de error; reduce solo el texto explicativo, sin sacrificar precisión.
- Trabaja con autonomía técnica dentro del alcance aprobado y de los ADRs aceptados. Informa el trabajo y los resultados sin pedir permiso por cada archivo o comando.
- Eleva al usuario las decisiones ejecutivas de alcance, fuente normativa, identidad/herencia entre productos, propiedad/promoción, MVP, piloto, compatibilidad y versiones. Presenta opciones, impacto y recomendación; espera su decisión antes de aceptarlas o implementar trabajo dependiente.
- Publicar/deprecar paquetes, migrar productos, hacer cambios incompatibles, mover o borrar fuentes, incurrir en gasto o cambiar servicios/configuración externos requiere aprobación explícita para la acción concreta.
- Ante riesgo de seguridad, privacidad, datos, API pública o cambio difícil de revertir, pausa y eleva opciones antes de actuar.
- Agrupa acciones técnicas relacionadas dentro del alcance aprobado. Informa por separado los resultados y cualquier desvío de alcance.
- Lee este archivo, `docs/roadmap.md` y los ADRs pertinentes antes de cambiar la arquitectura o los límites de paquetes.
- Un ADR **Propuesto** no es una decisión aprobada. No lo cambies silenciosamente a **Aceptado**.
- Implementa las decisiones aceptadas y actualiza sus consecuencias y la hoja de ruta.
- Trata `inputs/baseline/` como copias derivadas de `brand`; sincronízalas desde la fuente y no las edites de forma independiente.
- No inventes ni dupliques valores corporativos. Derívalos del contrato canónico cuando se acepte el ADR-0003.
- Mantén la lógica de negocio y la identidad específica dentro del producto, salvo que un ADR acepte explícitamente compartirlas.
- Conserva navegación por teclado, nombres accesibles, foco visible, movimiento reducido y áreas interactivas de 44×44 px según el contrato recibido.
- No publiques paquetes ni afirmes compatibilidad antes de demostrarlo con una aplicación consumidora.
- Relaciona cada cambio con una decisión aceptada o un entregable identificado en la hoja de ruta.

## Guía para cambios de componentes

- Antes de crear o modificar un componente, revisa [`docs/catalogo-de-componentes.md`](docs/catalogo-de-componentes.md), [`docs/guia-de-uso.md`](docs/guia-de-uso.md) y [`docs/component-ownership.md`](docs/component-ownership.md).
- Consulta [`docs/compatibilidad.md`](docs/compatibilidad.md) antes de afirmar soporte de versiones y [`docs/checklist-release.md`](docs/checklist-release.md) antes de preparar una distribución.
- Bigso UI solo declara las versiones listadas en la matriz; no deduzcas soporte a partir de rangos de npm ni de un build aislado.
- Los productos que copien componentes registran procedencia con [`docs/plantillas/procedencia-componente-copiado.md`](docs/plantillas/procedencia-componente-copiado.md) y revisan el registro central de avisos.
- No cambies el estado de ciclo de vida de un componente compartido mientras ADR-0017 siga propuesto; una deprecación o retirada requiere su decisión específica y el gate ejecutivo.
- Mantén en `@bigso/ui` solo componentes compartidos aceptados; la lógica de negocio, navegación y permisos permanecen en el producto.
- No promociones automáticamente un componente propio. Registra la necesidad en más de un producto, el responsable y la propuesta de contrato antes de cambiar su ownership.
- Si cambian API, estados, dependencias o requisitos de accesibilidad, actualiza catálogo, guía, evidencia y ADR relacionados en el mismo incremento.
