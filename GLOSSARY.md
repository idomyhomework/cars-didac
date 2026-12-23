# PLATINUMDIDACCARS

Web de compraventa de vehículos de ocasión premium: escaparate del stock, captación de clientes y gestión privada de solicitudes.

## Inventario

**Vehículo**:
Una unidad concreta del inventario de la empresa, con su ficha pública.
_Avoid_: Coche, anuncio, unidad, producto

**Ficha**:
La página pública con URL propia que presenta un Vehículo.
_Avoid_: Anuncio, detalle, página de producto

**Visibilidad**:
Si un Vehículo se muestra al público: **borrador** (oculto) o **publicado**. Es independiente del Estado comercial.
_Avoid_: Activo/inactivo, despublicado

**Estado comercial**:
La situación de venta de un Vehículo: **disponible**, **reservado** o **vendido**.
_Avoid_: Disponibilidad, status

**Stock**:
Los Vehículos publicados cuyo Estado comercial es disponible o reservado.
_Avoid_: Catálogo (el catálogo es la página que muestra el Stock), inventario disponible

**Archivo de vendidos**:
Los Vehículos publicados cuyo Estado comercial es vendido, mostrados aparte del Stock para dar confianza.
_Avoid_: Histórico, vendidos

**Destacado**:
Un Vehículo del Stock elegido para aparecer en la portada en un orden controlado.
_Avoid_: Featured, promocionado

## Captación

**Solicitud**:
Cualquier petición de contacto que deja un visitante con sus datos personales y su consentimiento.
_Avoid_: Lead, contacto, consulta, petición

**Tipo de solicitud**:
El origen de una Solicitud: **a_la_carta**, **consulta_vehiculo**, **contacto**, **financiacion** o **valoracion**.

**Vehículo a la carta**:
El servicio por el que la empresa busca para el cliente un vehículo que no está en el Stock; da lugar a Solicitudes de tipo a_la_carta.
_Avoid_: Encargo, búsqueda personalizada

**Estado de la solicitud**:
El punto del seguimiento comercial: **nueva**, **contactada**, **en_busqueda**, **propuesta_enviada**, **cerrada_ganada** o **cerrada_perdida**. Los estados en_busqueda y propuesta_enviada solo aplican a Solicitudes a_la_carta.
_Avoid_: Cerrada (sin indicar el resultado)
