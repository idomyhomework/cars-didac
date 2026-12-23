# 01: Arnés de pruebas (Vitest + Postgres de test)

**What to build:** Un arnés de pruebas mínimo con Vitest que arranca
`getPayload({config})` contra una base de datos Postgres de test
desechable (no la de desarrollo), siguiendo el patrón que traía la
plantilla oficial de Payload antes de retirarlo al limpiar el scaffold.
No es una slice visible para el usuario final: es el prefactor que habilita
los tests automatizados de los tickets 03 y 06.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] `pnpm test` ejecuta Vitest y pasa en limpio (sin tests todavía, o con un test trivial de humo).
- [ ] Existe un script (`pnpm test` o equivalente) que crea/migra una base de datos Postgres de test separada de la de desarrollo (puerto/nombre distinto) antes de correr la suite, y no dejar residuos si se interrumpe.
- [ ] Un test de ejemplo crea un documento vía el Local API de Payload (p. ej. un `Vehiculo` mínimo) y lo lee de vuelta, demostrando que el patrón funciona.
- [ ] La suite es rápida de ejecutar en local (no requiere red externa ni credenciales).
- [ ] Documentado en `docs/` cómo correr y resetear la base de datos de test (análogo a `docs/dev-database.md`).
