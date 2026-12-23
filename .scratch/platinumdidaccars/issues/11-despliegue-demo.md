# 11: Despliegue de la demo para el cliente

**What to build:** Una instancia de demostración en internet, con los datos
de `pnpm seed:demo` (ver `docs/seed-demo.md`), para mandar un enlace al
cliente. Sirve también de ensayo del despliegue de producción.

**Blocked by:** 03 (catálogo), 04 (ficha). Requiere además que exista el
VPS de Hetzner con Coolify.

**Status:** ready-for-agent

Decidido con el usuario (2026-12-23):

- VPS Hetzner con Coolify, como aplicación aparte y con su propia base de datos.
- Sin contraseña de acceso, pero sin indexar en buscadores.
- El cliente recibe un usuario con rol `comercial` para probar el panel.

- [ ] Existen migraciones de Payload y el arranque las aplica (hoy el esquema solo se crea con el push de desarrollo).
- [ ] El `Dockerfile` construye y arranca: falta `output: 'standalone'` en `next.config.ts` y la carpeta `public/` que copia.
- [ ] La imagen permite ejecutar `pnpm seed:demo` con `ALLOW_DEMO_SEED=true` (el build standalone no incluye `seed/` ni el CLI de Payload).
- [ ] Las imágenes subidas se guardan en un volumen persistente (`MEDIA_DIR`) y sobreviven a un redespliegue.
- [ ] La demo responde con `noindex` en todas las páginas; producción no.
- [ ] `PAYLOAD_SECRET` y la contraseña de Postgres son propios de la demo y no están en el repositorio.
- [ ] `Configuracion` tiene los datos de contacto rellenados y existe el usuario `comercial` del cliente.
- [ ] El enlace funciona por HTTPS desde un móvil fuera de la red local.
