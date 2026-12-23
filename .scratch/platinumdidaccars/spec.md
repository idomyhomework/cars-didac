# Spec: PLATINUMDIDACCARS — sitio público y captación (Fase 1)

Estado: `ready-for-agent`
Relacionado: [GLOSSARY.md](../../GLOSSARY.md), [ADR 0001](../../docs/adr/0001-nextjs-payload.md), [docs/dev-database.md](../../docs/dev-database.md)

## Problem Statement

PLATINUMDIDACCARS vende vehículos de ocasión premium pero no tiene presencia
web propia: depende de portales de terceros para mostrar su stock y no tiene
forma de captar, de manera ordenada, a los clientes que buscan un coche que
la empresa no tiene en ese momento (su servicio «Vehículo a la carta»).
Tampoco puede, hoy, actualizar su catálogo sin depender de un programador.

El modelo de datos y el panel privado ya existen (colecciones `Vehiculos`,
`Solicitudes`, `Users`, `Media`, global `Configuracion`, roles `admin` /
`comercial`), probados contra una base de datos real. Falta construir el
sitio público que un visitante ve, y el servicio que conecta sus formularios
con ese modelo ya existente.

## Solution

Un sitio público en Next.js, servido desde el mismo proyecto que el panel de
Payload, con: portada, catálogo con filtros y búsqueda libre, ficha individual
de cada Vehículo con botones de contacto directo, archivo de vehículos
vendidos, el formulario «Vehículo a la carta» como pieza central de
captación, páginas institucionales (Sobre nosotros, Servicios, Contacto),
SEO técnico, analítica con seguimiento de conversiones, y el aviso de cookies
exigido por el RGPD. Todo formulario público pasa por un único servicio de
captación (`solicitudes.ts`) que ya conoce las reglas de privacidad del
modelo `Solicitud`.

Quedan fuera de esta fase — están en el Fase 2 del plan de desarrollo — los
formularios de financiación y valoración de vehículo, las reseñas de Google
y el import/export de inventario; y del Fase 3, la sincronización con
portales externos, la CRM externa y el multiidioma.

## User Stories

**Portada**

1. Como visitante, quiero ver una imagen principal con un vehículo destacado y un mensaje comercial, para hacerme una idea inmediata de qué ofrece PLATINUMDIDACCARS.
2. Como visitante, quiero un botón «Ver vehículos» visible desde el primer segundo, para entrar al catálogo sin buscarlo.
3. Como visitante, quiero ver una selección de vehículos destacados en la portada, para descubrir unidades sin tener que filtrar.
4. Como visitante, quiero ver las ventajas de comprar aquí (garantía, financiación, transporte, cambio de titularidad, clientes satisfechos), para generarme confianza antes de seguir navegando.
5. Como visitante, quiero un acceso directo al servicio «Vehículo a la carta» desde la portada, para pedir un coche que no veo en el stock.
6. Como responsable del negocio, quiero poder cambiar el vehículo principal, el titular y los destacados de la portada desde el panel, para no depender de un programador en el día a día.

**Catálogo de vehículos**

7. Como visitante, quiero filtrar por marca, modelo, precio, año, kilometraje, combustible, transmisión, potencia, etiqueta medioambiental, carrocería y tracción, para llegar rápido a lo que me interesa.
8. Como visitante, quiero escribir una búsqueda libre («BMW automático gasolina») y obtener resultados razonables, sin tener que usar los filtros uno a uno.
9. Como visitante, quiero ordenar los resultados por precio, fecha de publicación, año o kilometraje, para comparar a mi manera.
10. Como visitante, quiero que el catálogo solo me muestre Vehículos publicados y del Stock (disponible o reservado), para no perder tiempo con lo que ya no se vende.
11. Como visitante, quiero que el catálogo funcione igual de bien en el móvil que en el ordenador, porque busco coches sobre todo desde el teléfono.
12. Como visitante, quiero ver en cada tarjeta del catálogo la foto principal, el precio, el año, el kilometraje y el estado (disponible/reservado), para decidir qué fichas abrir.

**Ficha de vehículo**

13. Como visitante, quiero una URL propia para cada vehículo, para poder compartirla por WhatsApp o guardarla.
14. Como visitante, quiero ver una galería de fotos ampliable del vehículo, para examinarlo con detalle antes de decidir.
15. Como visitante, quiero ver el resumen técnico (año, km, potencia, combustible, cambio) de un vistazo, sin tener que leer la descripción entera.
16. Como visitante, quiero leer la descripción comercial y el equipamiento/extras, para saber exactamente qué incluye.
17. Como visitante, quiero ver la información de garantía y de los servicios asociados (financiación, transporte, cambio de titularidad) cuando el vehículo los ofrezca, para saber qué viene incluido.
18. Como visitante, quiero un botón de WhatsApp que abra una conversación con un mensaje ya escrito que identifique el vehículo, para no tener que describirlo yo mismo.
19. Como visitante, quiero un botón de llamada directa y un formulario de consulta en la ficha, para elegir cómo contactar.
20. Como visitante, quiero ver vehículos similares al final de la ficha, para seguir mirando si este no me convence.
21. Como visitante, quiero que la ficha de un vehículo reservado muestre claramente ese estado, para no perder el tiempo escribiendo por uno que ya no está libre.
22. Como visitante, quiero que la ficha de un vehículo vendido siga existiendo (marcada como «Vendido»), para que un enlace compartido antes no se rompa.

**Vehículos vendidos**

23. Como visitante, quiero ver un archivo de vehículos ya vendidos, separado del stock disponible, para comprobar que la empresa realmente vende lo que publica.
24. Como visitante, no quiero poder confundir un vehículo vendido con uno disponible al navegar el catálogo normal.

**Vehículo a la carta**

25. Como visitante que no encuentra lo que busca, quiero un formulario donde describir el vehículo ideal (marca, modelo, versión, carrocería, presupuesto, antigüedad, kilometraje, mecánica, estética, equipamiento) y dejar mis datos de contacto, para que la empresa lo busque por mí.
26. Como visitante, quiero poder añadir un comentario libre y, opcionalmente, una foto o enlace de referencia, para explicar matices que los campos fijos no cubren.
27. Como visitante, quiero tener que aceptar la política de privacidad antes de enviar mis datos, para saber qué pasa con mi información.
28. Como visitante, quiero recibir una confirmación de que mi solicitud se ha recibido, sin que se me prometa plazo ni disponibilidad, para no hacerme expectativas falsas.
29. Como responsable comercial, quiero que cada solicitud «a la carta» me llegue por email en cuanto se envía, para poder reaccionar rápido.

**Consulta general y contacto**

30. Como visitante interesado en un vehículo concreto, quiero enviar una consulta desde su ficha sin repetir los datos del coche, porque el sistema ya sabe de cuál hablo.
31. Como visitante, quiero una página de Contacto con teléfono, correo, WhatsApp, formulario, horarios y ubicación, para elegir el canal que prefiera.
32. Como visitante, quiero un botón de WhatsApp flotante visible en todo el sitio, para escribir en cualquier momento sin buscar la página de contacto.

**Páginas institucionales**

33. Como visitante, quiero una página «Sobre nosotros» con la filosofía de la empresa y su forma de seleccionar vehículos, para confiar en quién me vende el coche.
34. Como visitante, quiero una página «Servicios» que explique garantía, financiación, transporte, cambio de titularidad y valoración de vehículo a cambio, para saber qué más ofrece la empresa aparte del coche.

**Gestión privada (ya construida, reutilizada en esta fase)**

35. Como personal del concesionario (admin o comercial), quiero gestionar el Stock (crear, editar, publicar, despublicar, cambiar estado comercial, destacar) desde el panel, sin ayuda de un programador.
36. Como personal del concesionario, quiero ver todas las Solicitudes entrantes en un único listado, filtrar por tipo y estado, y añadir notas internas, para hacer seguimiento comercial.
37. Como administrador, quiero ser la única persona que puede exportar Solicitudes o borrar Vehículos y usuarios, para controlar el acceso a datos personales.

**SEO, analítica y rendimiento**

38. Como responsable del negocio, quiero que cada ficha de vehículo tenga su propio título y descripción para buscadores, para aparecer en Google cuando alguien busque ese coche.
39. Como responsable del negocio, quiero un sitemap.xml y un robots.txt correctos, para que Google indexe el catálogo sin que se le indexen páginas que no debe.
40. Como responsable del negocio, quiero Google Analytics 4 y Search Console configurados con mis propias cuentas, para medir el tráfico sin depender del desarrollador.
41. Como responsable del negocio, quiero saber cuántos clics recibe cada botón de WhatsApp, llamada y cada formulario, para entender qué funciona.
42. Como visitante, quiero que las páginas carguen rápido y las imágenes se vean nítidas sin pesar de más, tanto en el móvil como en el ordenador.

**Privacidad**

43. Como visitante, quiero ver un aviso de cookies claro antes de que se activen las que no son esenciales, para decidir si las acepto.
44. Como visitante que envía cualquier formulario, quiero que mi información no quede expuesta públicamente en ninguna página del sitio.

## Implementation Decisions

### Ya construido (no se repite en esta fase, se reutiliza)

- Colecciones Payload `Vehiculos`, `Solicitudes`, `Users`, `Media`; global
  `Configuracion`; control de acceso por rol (`admin` / `comercial`);
  generación automática de `titulo`/`slug` en `Vehiculos`; tamaños de imagen
  responsivos en `Media` (incluida variante `og`); plugin SEO sobre
  `Vehiculos`. Ver `src/collections/*`, `src/globals/Configuracion.ts`,
  `src/access/*`.
- Base de datos de desarrollo local (puerto 5433, ver
  `docs/dev-database.md`). Producción usa un Postgres gestionado aparte
  (VPS Hetzner), fuera del alcance de este spec.

### Nuevo en esta fase

- **`src/lib/catalogo.ts`** (seam, funciones puras, sin acceso a red/DB):
  - `buildVehiculosWhere(filtros)`: traduce los filtros del catálogo
    (marca, modelo, precio min/max, año, km, combustible, transmisión,
    potencia, distintivo ambiental, carrocería, tracción, texto libre) a un
    objeto `where` de Payload. Solo debe considerar Vehículos publicados
    cuyo `estadoComercial` sea `disponible` o `reservado` (el Stock, según
    GLOSSARY.md) salvo que se pida explícitamente el Archivo de vendidos.
  - La búsqueda por texto libre usa los operadores `like`/`contains` de
    Postgres sobre `marca`, `modelo`, `version`; sin motor de búsqueda
    externo (decidido en el grill, Q10).
  - `ordenarVehiculos(orden)`: mapea las claves de ordenación admitidas
    (precio, fecha de publicación, año, kilometraje) a los parámetros `sort`
    de Payload.
  - `vehiculosSimilares(vehiculo, candidatos)`: misma marca **o** misma
    carrocería, precio ±25 %, solo Stock, máximo 4; si hay menos de 4,
    completa con las últimas publicaciones (decidido en el grill, Q21).
  - `buildWhatsAppLink(vehiculo, telefonoEmpresa)`: construye la URL
    `wa.me` con un mensaje precargado que identifica el vehículo (marca,
    modelo, versión, y su URL de ficha).
- **`src/lib/solicitudes.ts`** (seam): una única función
  `crearSolicitud(input, contexto)` usada por los tres formularios públicos
  de esta fase (`a_la_carta`, `consulta_vehiculo`, `contacto`). Responsable
  de, en este orden: (1) verificar el antispam (Cloudflare Turnstile +
  honeypot + límite de frecuencia), (2) crear el documento `Solicitud` vía
  Payload Local API con `overrideAccess: true` (la colección sigue sin
  permitir creación pública directa), (3) enviar el email de notificación
  interna (Resend) a la dirección configurada en `Configuracion`, (4) enviar
  el email de confirmación al cliente sin prometer plazo ni disponibilidad
  (briefing, sección 7). El verificador de Turnstile y el cliente de email
  se reciben como dependencias inyectables, para poder sustituirlos en los
  tests sin red real.
  - La función se diseña genérica en `tipo` para que añadir `financiacion` y
    `valoracion` en el Fase 2 no requiera rehacerla — solo añadir sus
    formularios públicos.
- **Páginas públicas** (Next.js App Router, bajo `src/app/(frontend)`):
  `/` (Inicio), `/vehiculos` (catálogo), `/vehiculos/[slug]` (ficha),
  `/vehiculos-vendidos` (archivo), `/vehiculo-a-la-carta`, `/sobre-nosotros`,
  `/servicios`, `/contacto`. Todas son Server Components que leen datos vía
  Payload Local API (no HTTP interno) para evitar una vuelta de red
  redundante dentro del propio servidor.
- **Formularios**: cada página de formulario público es un Client Component
  mínimo que envía a una Server Action; la Server Action es un envoltorio
  fino sobre `crearSolicitud`, propio de cada `tipo`, que mapea los campos
  visibles del formulario a la forma del `Solicitud`.
- **SEO técnico**: `app/sitemap.ts` y `app/robots.ts` (convenciones nativas
  de Next.js) generan el sitemap a partir de los Vehículos publicados;
  `canonical` y metadatos por página vía la API `generateMetadata` de
  Next.js, apoyada en lo que ya aporta el plugin SEO de Payload para
  Vehículos.
- **Analítica**: Google Analytics 4 vía `next/script`, cargado solo tras
  consentimiento (Google Consent Mode v2); Search Console se verifica por
  metaetiqueta, con el ID configurable. Seguimiento de clics en WhatsApp,
  llamada y envíos de formulario como eventos GA4.
- **Cookies/RGPD**: banner propio (sin Cookiebot ni similar), que fija el
  consentimiento en una cookie de primera parte y actualiza el Consent Mode
  antes de cargar cualquier script no esencial.
- **Carga inicial de stock**: hasta 30 Vehículos, con material del cliente,
  dados de alta a mano en el panel ya construido — no se desarrolla
  herramienta de importación en esta fase (eso es Fase 2).

## Testing Decisions

- Un test solo debe verificar comportamiento observable (qué devuelve o qué
  efecto produce una función/módulo), nunca su implementación interna.
- Se reinstaura un arnés mínimo de Vitest (existía en la plantilla oficial
  de Payload y se retiró al limpiar el scaffold) con una base de datos
  Postgres de test desechable, siguiendo el patrón propio de Payload:
  arrancar `getPayload({config})` contra esa base antes de cada suite de
  integración.
- **`src/lib/catalogo.ts`**: tests unitarios puros, sin base de datos, para
  `buildVehiculosWhere`, `ordenarVehiculos`, `vehiculosSimilares` y
  `buildWhatsAppLink`. Casos límite a cubrir explícitamente: un vehículo
  reservado debe seguir contándose en el Stock; un vehículo vendido nunca
  debe aparecer salvo que se pida el archivo; `vehiculosSimilares` con menos
  de 4 candidatos que cumplan el criterio debe completar con los últimos
  publicados, nunca con un vehículo fuera del Stock.
- **`src/lib/solicitudes.ts`**: tests de integración contra la base de datos
  de test, usando el Local API real y un verificador de Turnstile y un
  cliente de email de prueba (dobles inyectados, no mocks de red). Casos a
  cubrir: se crea el documento con el `tipo` correcto; un intento con el
  antispam fallido no crea ningún `Solicitud`; un cliente sin `consentimiento`
  no puede enviar la solicitud; el documento creado nunca es legible sin
  autenticación (reutiliza la regla de acceso ya existente, no se repite el
  test de acceso de la colección en sí, solo se confirma que el flujo
  público no la elude).
- Las páginas públicas (Server Components) no llevan tests automatizados en
  esta fase: se verifican manualmente contra los criterios de aceptación del
  briefing (dispositivos y navegadores habituales). Automatizarlas con
  Playwright queda abierto como mejora de Fase 2 (ver Further Notes).

## Out of Scope

- Formularios públicos de **financiación** y **valoración de vehículo**
  (Fase 2). El modelo `Solicitud` ya admite estos dos tipos a nivel de
  datos; no se construye su interfaz pública aquí.
- Integración de reseñas reales de Google (Fase 2).
- Importación/exportación de inventario (Fase 2).
- Sincronización con Coches.net/AutoScout24, CRM externa, automatización de
  avisos más allá del email de notificación interna, y multiidioma (Fase 3).
- Textos legales definitivos (política de privacidad, aviso legal,
  condiciones de cookies): se integran los huecos y el banner, pero el
  contenido jurídico en sí queda pendiente de que el cliente lo aporte o se
  redacte aparte (ver conversación del grill, Q16: «se irá viendo»).
- Tests automatizados de extremo a extremo (Playwright) para las páginas
  públicas.
- Formación del cliente y entrega de documentación/accesos: son tareas de
  cierre de proyecto, no de este spec de construcción.

## Further Notes

- El límite de frecuencia (rate limit) del formulario público se resuelve en
  esta fase con un contador simple en proceso, suficiente para un único
  servidor en el VPS acordado; si en el futuro se escala a más de una
  instancia, habrá que moverlo a un almacén compartido (Redis/Upstash) — no
  es necesario ahora.
- Si en algún ticket la mecánica exacta del buscador por texto libre o el
  diseño de las fichas no queda clara solo con esta spec, conviene resolverlo
  con un `/prototype` antes de implementarlo en firme, en vez de decidirlo
  sobre la marcha dentro del ticket.
- Cuando se divida este spec en tickets, los puntos ya resueltos en
  «Implementation Decisions → Ya construido» no necesitan ticket propio:
  solo se referencian como contexto para los tickets nuevos.
