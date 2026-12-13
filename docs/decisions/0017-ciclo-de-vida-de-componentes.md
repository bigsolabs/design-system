# ADR-0017: Ciclo de vida de componentes compartidos

- **Estado:** Aceptado
- **Fecha:** 2026-12-06
- **Responsable de la decisión:** responsable de producto y sistema de diseño de Bigso
- **Decisor:** usuario
- **Relacionados:** ADR-0002, ADR-0010, ADR-0014, ADR-0015, ADR-0016

## Contexto

La fase 8 incluye el retiro de componentes. Los ADR aceptados ya regulan ownership, compatibilidad y releases de paquetes, pero no fijan estados ni un proceso de deprecación para un componente compartido. `BigsoProfileMenuComponent` está en uso como piloto local y no se ha publicado. Los componentes propios permanecen bajo control de cada producto.

## Decisión

Usar cuatro estados para componentes compartidos:

1. **Piloto:** adopción limitada y evidencia en formación. No implica soporte estable ni promesa de compatibilidad fuera de la matriz comprobada.
2. **Estable:** tiene mantenedor asignado, necesidad demostrada en más de un producto, contrato, evidencia de accesibilidad y compatibilidad, y está incluido en un release público aprobado. Un tarball local no cambia por sí solo el estado del componente.
3. **Deprecado:** se recomienda dejar de usarlo. El aviso incluye motivo, alternativa, guía de migración y consumidores conocidos afectados. Se comunica en changelog y en el registro central al publicar el release aprobado; hasta entonces, el estado solo informa a los equipos locales.
4. **Retirado:** el componente deja de distribuirse desde `@bigso/ui`. No significa borrar su historial fuente, deprecar `@bigso/ui-angular@1.0.1` ni migrar los consumidores de ese paquete antiguo. La retirada pública ocurre solo en una versión mayor y después del periodo de transición aprobado para ese caso.

El estado actual de `BigsoProfileMenuComponent` permanece **Piloto**: aunque tiene mantenedor provisional asignado, falta demostrar necesidad en más de un producto, además de cumplir los demás criterios de evidencia y release, antes de declararlo estable. Un componente propio no pasa por este ciclo central salvo que el producto lo proponga para promoción. Las copias locales no se retiran ni actualizan automáticamente; cada producto decide y registra su migración.

Cada transición de un componente estable a **Deprecado** o **Retirado** requiere un ADR específico y aprobación ejecutiva para el componente y consumidores afectados. No se comunica una deprecación a consumidores hasta que el aviso y la migración correspondientes formen parte del release autorizado.

## Alternativas

1. **Estados explícitos y transición por release.** Recomendado: separa el piloto de una promesa estable y conserva una ruta visible de migración.
2. **Deprecar y retirar en cualquier versión.** Da flexibilidad, pero no informa a consumidores sobre incompatibilidades ni alternativas.
3. **Periodo fijo de soporte para todo componente.** Aporta previsibilidad, pero compromete a Bigso a mantener versiones incluso cuando no existan consumidores o un responsable disponible.

## Decisiones ejecutivas registradas

- **Aprobación ejecutiva (2026-12-06):** se aceptan los cuatro estados; Estable requiere evidencia en más de un producto, mantenedor asignado y release público aprobado.
- **Transición de retirada:** no se fija una duración mínima ni una versión minor obligatoria; el ADR específico define el periodo, los consumidores afectados y las correcciones incluidas. Seguridad y accesibilidad se evalúan explícitamente en ese ADR.
- **Avisos:** changelog y registro central son los canales documentales aceptados. Antes de que existan consumidores con copias se definirán responsable, canal proactivo y frecuencia de aviso.
- **Aprobación por caso:** toda transición de un componente estable a Deprecado o Retirado requiere ADR y autorización ejecutiva específica.

## Consecuencias

- El catálogo distingue un componente piloto de uno estable.
- Deprecar requiere alternativa, migración y revisión de consumidores conocidos.
- El componente deprecado mantiene las correcciones que se acuerden durante el periodo de transición; el alcance de esas correcciones debe quedar registrado en el ADR específico.
- Retirar un componente estable se considera cambio incompatible y requiere versión mayor y autorización ejecutiva específica.
- Esta decisión no modifica `@bigso/ui-angular@1.0.1`, no publica paquetes ni cambia el estado del componente piloto.
- La aprobación de este ADR no convierte `BigsoProfileMenuComponent` en Estable: sigue en Piloto hasta cumplir las condiciones de la decisión.
