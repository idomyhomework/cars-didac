const precio = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
  useGrouping: true,
})
const numero = new Intl.NumberFormat('es-ES', { useGrouping: true })

export const formatearPrecio = (valor: number) => precio.format(valor)
export const formatearNumero = (valor: number) => numero.format(valor)
