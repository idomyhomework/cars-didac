# Base de datos de desarrollo (solo esta máquina)

No usamos el PostgreSQL 17 "de sistema" (puerto 5432) porque su superusuario
tiene contraseña que no recordamos. En su lugar hay un **clúster de
PostgreSQL independiente**, propio de este proyecto:

- Binarios: los mismos de `C:\Program Files\PostgreSQL\17\bin` (initdb, pg_ctl).
- Datos: `C:\Users\alexs\platinum-pgdata` (fuera del repo).
- Puerto: **5433** (para no chocar con el 5432 del sistema).
- Autenticación: `trust` (sin contraseña) — solo válido en local, nunca así en producción.
- Rol: `platinum`. Base de datos: `platinumdidaccars`.

## Arrancar / parar

```bash
PGBIN="/c/Program Files/PostgreSQL/17/bin"
PGDATA="/c/Users/alexs/platinum-pgdata"

# arrancar
"$PGBIN/pg_ctl.exe" -D "$PGDATA" -o "-p 5433" -l "$PGDATA/server.log" start

# parar
"$PGBIN/pg_ctl.exe" -D "$PGDATA" stop
```

`.env` ya apunta aquí: `DATABASE_URL=postgres://platinum@127.0.0.1:5433/platinumdidaccars`.

## Producción

En producción (VPS Hetzner, ver Q13) se usará un Postgres con contraseña real,
gestionado por Docker/Coolify, con backups a Cloudflare R2 — no este clúster.
