# 05: Vehículos vendidos (archivo)

**What to build:** La página `/vehiculos-vendidos`: un archivo de Vehículos
publicados cuyo Estado comercial es vendido, claramente separado del Stock,
para mostrar actividad y generar confianza sin poder confundirse con el
catálogo de disponibles.

**Blocked by:** 04 (reutiliza la plantilla de ficha para el detalle de cada vehículo vendido)

**Status:** ready-for-agent

- [ ] `/vehiculos-vendidos` lista únicamente Vehículos publicados con `estadoComercial = vendido`.
- [ ] Ningún vehículo vendido aparece en `/vehiculos` (catálogo del Stock) ni en los Destacados de portada, aunque esté publicado.
- [ ] Cada tarjeta del archivo enlaza a la ficha individual del vehículo (la misma ruta `/vehiculos/[slug]` del ticket 04), que sigue mostrando el estado «Vendido».
- [ ] Documentado (en este ticket o en el panel) que, si una ficha vendida muestra fotos o matrícula de un cliente sin autorización, se resuelve marcando el vehículo como borrador — la Visibilidad ya existente cubre este caso, no hace falta UI nueva.
- [ ] La página es responsive y visualmente coherente con el resto del sitio.
