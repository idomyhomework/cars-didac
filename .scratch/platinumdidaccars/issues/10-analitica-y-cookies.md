# 10: Analítica, seguimiento de conversiones y aviso de cookies

**What to build:** El banner de cookies propio con Google Consent Mode v2,
Google Analytics 4 y la verificación de Google Search Console, más el
seguimiento de clics en WhatsApp, llamada y envíos de formulario como
eventos de conversión.

**Blocked by:** 02 (banner y scripts aplican a todo el sitio, sitewide),
06 (necesita los formularios ya construidos para instrumentar sus envíos)

**Status:** ready-for-agent

- [ ] En la primera visita aparece un aviso de cookies claro, sin ser una ventana emergente intrusiva ni ralentizar la carga.
- [ ] Antes de que el visitante acepte, los scripts no esenciales (GA4) no se cargan o se cargan en modo denegado por defecto (Consent Mode v2); tras aceptar, se actualiza el consentimiento y GA4 empieza a medir.
- [ ] La preferencia de cookies del visitante se recuerda entre visitas (no vuelve a preguntar en cada página).
- [ ] Google Analytics 4 está integrado con un ID configurable (variable de entorno), sin credenciales hardcodeadas.
- [ ] Existe verificación de Google Search Console (metaetiqueta configurable).
- [ ] Se registran eventos de conversión al pulsar un botón de WhatsApp, un botón de llamada, o al enviar cualquiera de los formularios (a la carta, consulta, contacto).
- [ ] Nada de esto expone públicamente los datos personales de ninguna Solicitud.
