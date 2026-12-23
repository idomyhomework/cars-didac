# 06: Servicio de captación de Solicitudes + formulario «Vehículo a la carta»

**What to build:** El seam `solicitudes.ts` — una única función
`crearSolicitud(input, contexto)` que valida antispam (Turnstile +
honeypot + límite de frecuencia), crea el documento `Solicitud` vía el
Local API de Payload con `overrideAccess: true`, envía el email de
notificación interna y el de confirmación al cliente — y, sobre ella, la
página `/vehiculo-a-la-carta` con el formulario completo descrito en el
briefing. Esta es la funcionalidad que el briefing marca como prioritaria.

**Blocked by:** 01 (arnés de pruebas, para los tests de integración), 02
(cabecera/pie de la página)

**Status:** ready-for-agent

- [ ] `crearSolicitud` tiene tests de integración (Local API real contra la base de test, con el verificador de Turnstile y el cliente de email inyectados como dobles, no mocks de red) que cubren: se crea el documento con `tipo = a_la_carta` y los datos enviados; un antispam fallido no crea ningún documento; falta de `consentimiento` impide el envío; el documento creado no es legible sin autenticación.
- [ ] `/vehiculo-a-la-carta` muestra el titular propuesto en el briefing y el formulario completo: datos del cliente (nombre, teléfono, email — obligatorios), vehículo (marca, modelo, versión, carrocería), presupuesto (mín/máx, gastos adicionales), antigüedad y uso (año mínimo, km máximo), mecánica (combustible, potencia, transmisión, tracción), estética (color exterior/interior, puertas), equipamiento deseado, y un campo libre con opción de adjuntar foto o enlace de referencia.
- [ ] El formulario exige aceptar la política de privacidad antes de poder enviarse.
- [ ] Al enviar, el visitante ve una confirmación de recepción que no promete plazo ni disponibilidad.
- [ ] El envío está protegido con Turnstile, un campo honeypot y un límite de frecuencia básico (aceptable para una sola instancia de servidor).
- [ ] Al crearse la Solicitud, llega un email de notificación interna a la dirección configurada, y un email de confirmación al cliente.
- [ ] La solicitud queda visible en el panel privado ya existente (colección `Solicitudes`), sin trabajo adicional de panel en este ticket.
