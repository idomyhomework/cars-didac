# 07: Consulta de vehículo desde la ficha + Contacto general

**What to build:** Los otros dos tipos de Solicitud en alcance de esta fase,
ambos como clientes finos del servicio `crearSolicitud` ya construido: el
formulario de consulta anclado a una ficha de vehículo (`tipo =
consulta_vehiculo`, con el vehículo preidentificado) y la página
`/contacto` con su formulario (`tipo = contacto`) y los datos de contacto
de la empresa.

**Blocked by:** 06 (reutiliza `crearSolicitud`), 04 (necesita la ficha
para anclar el formulario de consulta)

**Status:** ready-for-agent

- [ ] Desde la ficha de un vehículo, el visitante puede enviar una consulta sin tener que volver a escribir qué vehículo le interesa; la Solicitud creada queda vinculada a ese Vehículo.
- [ ] `/contacto` muestra teléfono, correo, WhatsApp, horarios y ubicación (si corresponde), leídos de `Configuracion`, además de un formulario de contacto general.
- [ ] Ambos formularios exigen aceptar la política de privacidad y pasan por el mismo antispam que el ticket 06.
- [ ] Ambos tipos de Solicitud generan su email de notificación interna correspondiente.
- [ ] Ambos formularios muestran una confirmación clara de envío al visitante.

**Nota:** la ficha (ticket 04) aún no tiene ningún formulario: hay que crearlo aquí,
junto a los botones de contacto.
