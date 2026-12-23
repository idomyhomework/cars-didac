# 09: SEO técnico (sitemap, robots, metadatos, datos estructurados)

**What to build:** La capa de SEO técnico del sitio: sitemap.xml y
robots.txt generados a partir del contenido real, metadatos únicos por
página y por vehículo, y datos estructurados adecuados para negocio local
y vehículos, cumpliendo las directrices de Google.

**Blocked by:** 03 (catálogo), 04 (ficha), 05 (archivo de vendidos) — se
necesita que existan para enumerar las URLs reales y decidir qué se indexa

**Status:** ready-for-agent

- [ ] `/sitemap.xml` incluye todas las páginas estáticas y la ficha de cada Vehículo publicado (Stock y vendidos), con fechas de actualización razonables.
- [ ] `/robots.txt` permite el rastreo del sitio público y no expone rutas del panel privado (`/admin`, `/api`).
- [ ] Cada página pública y cada ficha de vehículo tiene un `<title>` y meta descripción únicos (reutilizando lo que ya aporta el plugin SEO de Payload en Vehículos).
- [ ] Cada ficha de vehículo incluye una URL canónica.
- [ ] Las fichas de vehículo incluyen datos estructurados (JSON-LD) apropiados, y la página de contacto/portada incluye datos estructurados de negocio local.
- [ ] Las imágenes de las fichas tienen texto alternativo (ya existe en `Media.alt`; aquí se confirma que se usa en el `<img>`/`<Image>` renderizado).
