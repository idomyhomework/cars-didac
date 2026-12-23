import type { Where } from 'payload'

/**
 * Reglas del catálogo como funciones puras, sin acceso a red ni base de datos.
 * La Local API de Payload ignora el control de acceso por defecto, así que la
 * Visibilidad se filtra aquí de forma explícita.
 */

/** Condiciones del Stock: publicado y con Estado comercial disponible o reservado. */
export const stockCondiciones = (): Where[] => [
  { _status: { equals: 'published' } },
  { estadoComercial: { in: ['disponible', 'reservado'] } },
]

/** Vehículos Destacados de la portada: siempre del Stock. */
export const destacadosWhere = (): Where => ({
  and: [...stockCondiciones(), { destacado: { equals: true } }],
})

const MENSAJE_WHATSAPP_GENERICO = 'Hola, me gustaría recibir información sobre vuestros vehículos.'

/**
 * Enlace de WhatsApp sin Vehículo asociado (cabecera, pie, botón flotante).
 * Devuelve null si no hay número configurado, para no pintar un botón roto.
 */
export const buildWhatsAppLinkGenerico = (telefono: string | null | undefined): string | null => {
  // wa.me exige solo dígitos con prefijo internacional, sin «+» ni «00».
  const digitos = (telefono ?? '').replace(/\D/g, '').replace(/^00/, '')
  const esMovilSinPrefijo = /^[67]\d{8}$/.test(digitos)
  const numero = esMovilSinPrefijo ? `34${digitos}` : digitos
  return numero
    ? `https://wa.me/${numero}?text=${encodeURIComponent(MENSAJE_WHATSAPP_GENERICO)}`
    : null
}
