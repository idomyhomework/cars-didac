# 03: Catálogo de vehículos: filtros, búsqueda libre y orden

**What to build:** La página `/vehiculos`: listado completo del Stock
(Vehículos publicados cuyo Estado comercial es disponible o reservado),
con filtros, búsqueda por texto libre y ordenación, construidos sobre un
módulo de funciones puras (`catalogo.ts`: `buildVehiculosWhere` y
`ordenarVehiculos`) probado de forma unitaria antes de conectarlo a la
página.

**Blocked by:** 01 (arnés de pruebas, para los tests unitarios de
`catalogo.ts`), 02 (cabecera/pie de la página)

**Status:** done

- [x] `buildVehiculosWhere` y `ordenarVehiculos` tienen tests unitarios (sin base de datos) que cubren: un vehículo reservado cuenta como Stock; un vehículo vendido nunca aparece salvo que se pida explícitamente; cada filtro del briefing se traduce correctamente (marca, modelo, precio mín/máx, año, km, combustible, transmisión, potencia, distintivo ambiental, carrocería, tracción); la búsqueda libre («BMW automático gasolina») encuentra resultados razonables sobre marca/modelo/versión.
- [x] `/vehiculos` muestra tarjetas con foto principal, precio, año, kilometraje y estado (disponible/reservado), solo del Stock publicado.
- [x] El visitante puede aplicar cualquier combinación de los filtros listados arriba y ver los resultados actualizarse.
- [x] El visitante puede ordenar por precio, fecha de publicación, año o kilometraje.
- [x] El visitante puede usar el cuadro de búsqueda libre.
- [x] El catálogo funciona correctamente en móvil (criterio de aceptación explícito del briefing).
- [x] Si no hay resultados para una combinación de filtros, se muestra un estado vacío claro, no una página rota o en blanco.
