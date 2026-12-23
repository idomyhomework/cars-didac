# 02: Cimiento del sitio público: cabecera, pie y portada (Inicio)

**What to build:** El armazón que comparten todas las páginas públicas
(cabecera con logo, navegación y acceso directo a WhatsApp/llamada; pie con
datos de contacto y redes sociales, todo leído del global `Configuracion`),
más la página de Inicio: imagen/vehículo principal, mensaje comercial,
botón «Ver vehículos», vehículos Destacados, ventajas de comprar aquí, y
acceso al servicio «Vehículo a la carta». Un botón de WhatsApp flotante
visible en todo el sitio también se construye aquí, por ser parte de la
cabecera/chrome global.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] Toda página pública muestra la misma cabecera y pie, con el logotipo, el lema «CALIDAD Y LUJO», teléfono, WhatsApp y enlaces de navegación a las secciones del mapa del sitio (aunque algunas páginas aún no existan, los enlaces pueden apuntar a rutas por crear en tickets posteriores).
- [x] Un botón de WhatsApp flotante está visible en todas las páginas, con un mensaje genérico precargado (no asociado a un vehículo concreto).
- [x] La portada muestra un vehículo/imagen principal y un mensaje comercial, configurables desde `Configuracion` (campo `heroVehiculo`, `heroTitular`, `heroSubtitulo`) sin tocar código.
- [x] La portada muestra los vehículos marcados como Destacados, respetando su `ordenDestacado`, y solo los que estén publicados y en Stock (disponible o reservado).
- [x] La portada incluye la sección de ventajas (garantía, atención personalizada, ubicación, experiencia) y un botón de acceso al servicio «Vehículo a la carta».
- [x] El diseño es responsive real (probado al menos en una resolución móvil y una de escritorio) y sigue la dirección visual del briefing (negro/antracita/blanco con detalles azul metalizado, tipografía con jerarquía clara).
- [x] No hay tests automatizados obligatorios para esta página (decisión del spec); se verifica manualmente.
