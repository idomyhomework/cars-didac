import type { Vehiculo } from '@/payload-types'

const MAX_SIGUIENTES = 8

type DatosPortada = Pick<
  Vehiculo,
  'id' | 'destacado' | 'ordenDestacado' | 'carroceria' | 'createdAt'
>

/** Primero los Destacados, en el orden del panel; después el resto. Los empates, por fecha. */
const porInteres = (a: DatosPortada, b: DatosPortada): number => {
  const orden = (v: DatosPortada) => (v.destacado ? (v.ordenDestacado ?? Number.MAX_VALUE) : Infinity)
  const [ordenA, ordenB] = [orden(a), orden(b)]
  return ordenA === ordenB
    ? Date.parse(b.createdAt) - Date.parse(a.createdAt)
    : ordenA < ordenB
      ? -1
      : 1
}

/**
 * Reparte el Stock entre las secciones de la portada. El principal es el elegido en el
 * panel; si ya no está en el Stock, el primer Destacado o, si no hay, el último publicado.
 */
export function prepararPortada<T extends DatosPortada>(
  stock: T[],
  elegidoId: number | null | undefined,
) {
  const ordenados = [...stock].sort(porInteres)
  const principal = ordenados.find(({ id }) => id === elegidoId) ?? ordenados[0] ?? null

  const carrocerias = [...new Set(ordenados.map(({ carroceria }) => carroceria))]
    .map((valor) => {
      const suyos = ordenados.filter(({ carroceria }) => carroceria === valor)
      // El principal ya se ve arriba: mejor ilustrar con otro.
      return { valor, total: suyos.length, muestra: suyos.find((v) => v !== principal) ?? suyos[0] }
    })
    .sort((a, b) => b.total - a.total)

  return {
    principal,
    siguientes: ordenados.filter((v) => v !== principal).slice(0, MAX_SIGUIENTES),
    carrocerias,
  }
}
