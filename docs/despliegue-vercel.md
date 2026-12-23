# Demo en Vercel

Instancia de demostración para el cliente (ticket 11). Producción irá al VPS
(ver [ADR 0001](adr/0001-nextjs-payload.md)): esto es solo para la demo.

El plan Hobby de Vercel es solo para uso no comercial. Una demo para un cliente
necesita el plan Pro.

## Qué hace el código

- `vercel.json`: aplica las migraciones (`payload migrate`) antes de compilar y
  ejecuta la web en Fráncfort (`fra1`).
- Con `BLOB_READ_WRITE_TOKEN`, las fotos van a Vercel Blob. Sin él, a `MEDIA_DIR`.
- Con `NOINDEX=true`, todas las respuestas piden a los buscadores que no indexen.

## Pasos

1. En Vercel, crea el proyecto a partir del repositorio de GitHub. El primer
   despliegue falla mientras no haya base de datos: es normal.
2. En la pestaña Storage del proyecto, crea y conecta, **solo para Production**:
   - una base **Neon** en Fráncfort (define `DATABASE_URL`);
   - un almacén **Blob** público (define `BLOB_READ_WRITE_TOKEN`).
3. En Settings → Environment Variables, añade, también solo para Production:

   | Variable | Valor |
   | --- | --- |
   | `PAYLOAD_SECRET` | uno nuevo: `openssl rand -hex 32` |
   | `NEXT_PUBLIC_SERVER_URL` | la URL de la demo, `https://….vercel.app` |
   | `NOINDEX` | `true` |

4. Vuelve a desplegar. Las variables se leen al compilar: si cambias alguna, hay
   que desplegar otra vez.
5. **Enseguida**, abre `/admin` y crea el primer usuario. Hasta entonces puede
   hacerlo cualquiera que conozca la dirección. En Roles, cambia «Comercial» por
   «Administrador»: un comercial no puede crear más usuarios.
6. Siembra los datos desde tu ordenador (Git Bash), con los valores de Vercel:

   ```bash
   NODE_ENV=production ALLOW_DEMO_SEED=true \
   DATABASE_URL='postgres://…' BLOB_READ_WRITE_TOKEN='vercel_blob_rw_…' \
   pnpm seed:demo
   ```

   `NODE_ENV=production` es imprescindible: sin él, Payload modificaría el esquema
   por su cuenta y las migraciones siguientes fallarían. No guardes estos valores
   en `.env`: tu entorno local pasaría a usar la demo.
7. En el panel, rellena Configuración y crea el usuario `comercial` del cliente.

## Cambios en el esquema

Si cambias una colección o un global, crea la migración y súbela con el cambio:

```bash
pnpm payload migrate:create nombre-del-cambio
```

No ejecutes `pnpm payload migrate` contra la base de desarrollo: su esquema se
actualiza solo al arrancar `pnpm dev`.
