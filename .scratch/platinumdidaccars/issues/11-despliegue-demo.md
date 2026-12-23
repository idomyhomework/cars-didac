# 11: Despliegue de la demo para el cliente

**What to build:** Una instancia de demostración en internet, con los datos
de `pnpm seed:demo` (ver `docs/seed-demo.md`), para mandar un enlace al
cliente. Sirve también de ensayo del despliegue de producción.

**Blocked by:** 03 (catálogo), 04 (ficha). Requiere una cuenta de Vercel (plan
Pro: el Hobby no admite uso comercial).

**Status:** código preparado; falta el despliegue, que hace el usuario siguiendo
`docs/despliegue-vercel.md`.

Decidido con el usuario (2026-12-23):

- La demo va en Vercel, con Neon y Vercel Blob. Sustituye a la decisión anterior
  (VPS Hetzner con Coolify), que se mantiene para producción.
- Sin contraseña de acceso, pero sin indexar en buscadores.
- El cliente recibe un usuario con rol `comercial` para probar el panel.

- [x] Existen migraciones de Payload y el despliegue las aplica.
- [x] Las imágenes subidas se guardan en Vercel Blob si hay token.
- [x] La demo responde con `noindex` en todas las páginas (`NOINDEX=true`); producción no.
- [ ] Las fotos subidas desde el panel de la demo se ven y sobreviven a un redespliegue.
- [ ] La demo tiene los datos de `pnpm seed:demo`.
- [ ] `PAYLOAD_SECRET` y la contraseña de Postgres son propios de la demo y no están en el repositorio.
- [ ] `Configuracion` tiene los datos de contacto rellenados y existe el usuario `comercial` del cliente.
- [ ] El enlace funciona por HTTPS desde un móvil.

**Pendiente para producción (VPS), fuera de este ticket:** el `Dockerfile` necesita
`output: 'standalone'` en `next.config.ts` y la carpeta `public/`, aplicar las
migraciones al arrancar y un volumen persistente para `MEDIA_DIR`.
