# 04: Ficha individual de vehículo

**What to build:** La página `/vehiculos/[slug]`: ficha completa de un
Vehículo, con su propia URL compartible, ampliando `catalogo.ts` con dos
funciones puras más —`vehiculosSimilares` y `buildWhatsAppLink`— probadas
unitariamente antes de conectarlas a la página.

**Blocked by:** 03 (amplía el mismo módulo `catalogo.ts`)

**Status:** done

- [x] `vehiculosSimilares` tiene tests unitarios que cubren: misma marca o misma carrocería, precio ±25 %, solo vehículos del Stock, máximo 4 resultados; si hay menos de 4 que cumplan el criterio, completa con los últimos publicados, nunca con uno fuera del Stock.
- [x] `buildWhatsAppLink` tiene tests unitarios: genera una URL `wa.me` válida con un mensaje que identifica marca, modelo, versión y la URL de la ficha.
- [x] La ficha muestra galería de fotos ampliable, nombre completo, precio, estado de disponibilidad, resumen técnico (año, km, potencia, combustible, cambio), descripción comercial, equipamiento/extras, y la información de garantía/servicios asociados cuando el vehículo los tenga.
- [ ] La ficha muestra botones de WhatsApp (con el mensaje precargado), llamada directa y un formulario de consulta (el formulario en sí se conecta en el ticket 07; aquí puede quedar como UI sin enviar aún, o integrarse si 07 ya está hecho).
- [x] Un vehículo reservado muestra claramente ese estado en la ficha.
- [x] Un vehículo vendido conserva su ficha visible (marcada «Vendido»), sin que su URL deje de funcionar.
- [x] Al final de la ficha aparece la sección de vehículos similares.
- [x] Existen enlaces para compartir la ficha en WhatsApp y redes sociales.
- [x] La página es responsive y las imágenes cargan en un tamaño adecuado (usa las variantes de imagen ya generadas por `Media`).

**Nota:** WhatsApp y llamada están hechos. Por decisión del usuario, el formulario de
consulta no se muestra hasta que pueda enviarse: se añade entero en el ticket 07.
