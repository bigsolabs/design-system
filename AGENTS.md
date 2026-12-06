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
