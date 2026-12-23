# Base de datos de test

Los tests de integración arrancan Payload (`getPayload({ config })`) contra
una base de datos Postgres **desechable**, nunca contra la de desarrollo.

- Servidor: el mismo clúster local de desarrollo (ver
  [dev-database.md](dev-database.md)), puerto **5433**.
- Base de datos: **`platinumdidaccars_test`** (la de desarrollo es
  `platinumdidaccars`).
- Credenciales: ninguna (auth `trust` local). No hace falta red externa.

## Correr los tests

```bash
# El clúster local tiene que estar arrancado (ver dev-database.md)
pnpm test          # una pasada
pnpm test:watch    # modo watch
```

Qué pasa en cada ejecución (`tests/globalSetup.ts`):

1. Borra `platinumdidaccars_test` si existe y la crea vacía.
2. Cada suite llama a `getPayload`, que crea el esquema con el push de
   desarrollo de Payload (no hay migraciones todavía). El push no se hace con
   `NODE_ENV=production`; Vitest usa `NODE_ENV=test`. Cuando existan
   migraciones, este paso pasará a ser `payload migrate`.
3. Al acabar, borra la base de test.

Vitest sobrescribe `DATABASE_URL` y `PAYLOAD_SECRET` (ver
`vitest.config.mts`), así que el `.env` de desarrollo no se usa en los tests.

## Resetear / limpiar

Si una ejecución se interrumpe (Ctrl+C) puede quedar la base de test creada.
No hace falta hacer nada: la siguiente ejecución la borra al empezar. Para
borrarla a mano:

```bash
"/c/Program Files/PostgreSQL/17/bin/psql.exe" -h 127.0.0.1 -p 5433 -U platinum -d postgres \
  -c 'DROP DATABASE IF EXISTS platinumdidaccars_test WITH (FORCE)'
```

## Otro servidor (CI, otra máquina)

Exporta `TEST_DATABASE_URL` en la shell antes de `pnpm test` (Vitest no lee
`.env`):

```bash
TEST_DATABASE_URL=postgres://usuario:clave@host:5432/platinumdidaccars_test pnpm test
```

Requisitos: Postgres 13 o superior (`DROP DATABASE … WITH (FORCE)`), una base
de mantenimiento `postgres` en ese servidor y un rol con permiso para crear y
borrar bases de datos. Por seguridad, el
arnés rechaza cualquier URL cuyo nombre de base no termine en `_test`.

## Escribir tests

- Integración (con base de datos): `tests/int/*.int.spec.ts`, siguiendo
  `tests/int/vehiculos.int.spec.ts`.
- Los ficheros se ejecutan en serie (`fileParallelism: false`) porque
  comparten la misma base.
