const precio = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
  useGrouping: true,
})
const numero = new Intl.NumberFormat('es-ES', { useGrouping: true })

export const formatearPrecio = (valor: number) => precio.format(valor)
export const formatearNumero = (valor: number) => numero.format(valor)

/** Enlace `tel:` y texto legible de un teléfono, o null si no contiene ningún número. */
export function leerTelefono(
  telefono: string | null | undefined,
): { href: string; texto: string } | null {
  const escrito = (telefono ?? '').trim()
  const digitos = escrito.replace(/\D/g, '').replace(/^00/, '')
  if (!digitos) return null

  const espanol = digitos.match(/^(?:34)?([6-9]\d{2})(\d{2})(\d{2})(\d{2})$/)
  if (espanol) {
    const grupos = espanol.slice(1)
    return { href: `tel:+34${grupos.join('')}`, texto: `+34 ${grupos.join(' ')}` }
  }
  const esInternacional = /^(\+|00)/.test(escrito)
  return { href: `tel:${esInternacional ? '+' : ''}${digitos}`, texto: escrito }
}
