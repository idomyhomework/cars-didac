# 05: Vehículos vendidos (archivo)

**What to build:** La página `/vehiculos-vendidos`: un archivo de Vehículos
publicados cuyo Estado comercial es vendido, claramente separado del Stock,
para mostrar actividad y generar confianza sin poder confundirse con el
catálogo de disponibles.

**Blocked by:** 04 (reutiliza la plantilla de ficha para el detalle de cada vehículo vendido)

**Status:** done

- [x] `/vehiculos-vendidos` lista únicamente Vehículos publicados con `estadoComercial = vendido`.
- [x] Ningún vehículo vendido aparece en `/vehiculos` (catálogo del Stock) ni en los Destacados de portada, aunque esté publicado.
- [x] Cada tarjeta del archivo enlaza a la ficha individual del vehículo (la misma ruta `/vehiculos/[slug]` del ticket 04), que sigue mostrando el estado «Vendido».
- [x] Documentado (en este ticket o en el panel) que, si una ficha vendida muestra fotos o matrícula de un cliente sin autorización, se resuelve marcando el vehículo como borrador — la Visibilidad ya existente cubre este caso, no hace falta UI nueva.
- [x] La página es responsive y visualmente coherente con el resto del sitio.

**Nota:** Si una ficha vendida muestra una matrícula o a un cliente sin su autorización, se
pasa el Vehículo a borrador: deja de verse en el Archivo y su URL da 404. Lo recuerda la
ayuda del campo «Estado comercial» en el panel.
