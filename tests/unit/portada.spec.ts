import { describe, expect, it } from 'vitest'

import { prepararPortada } from '../../src/lib/portada'

type Coche = Parameters<typeof prepararPortada>[0][number]

/** Un Vehículo publicado el día `id`: cuanto mayor el id, más reciente. */
const coche = (id: number, datos: Partial<Coche> = {}): Coche => ({
  id,
  destacado: false,
  ordenDestacado: null,
  carroceria: 'suv',
  createdAt: new Date(Date.UTC(2026, 0, id)).toISOString(),
  ...datos,
})
const destacado = (id: number, ordenDestacado: number | null) =>
  coche(id, { destacado: true, ordenDestacado })
const ids = (coches: Coche[]) => coches.map(({ id }) => id)

describe('prepararPortada', () => {
  it('el principal es el elegido en el panel', () => {
    const { principal } = prepararPortada([destacado(1, 1), coche(2)], 2)

    expect(principal?.id).toBe(2)
  })

  it('si el elegido ya no está en el Stock, el principal es el primer Destacado', () => {
    const { principal } = prepararPortada([coche(5), destacado(1, 2), destacado(2, 1)], 99)

    expect(principal?.id).toBe(2)
  })

  it('sin elegido ni Destacados, el principal es el último publicado', () => {
    expect(prepararPortada([coche(1), coche(3), coche(2)], null).principal?.id).toBe(3)
  })

  it('después van los Destacados en su orden y luego los últimos publicados', () => {
    const stock = [coche(1), coche(6), destacado(2, 2), destacado(3, null), destacado(4, 1), coche(5)]

    expect(ids(prepararPortada(stock, 5).siguientes)).toEqual([4, 2, 3, 6, 1])
  })

  it('muestra como máximo 8, sin repetir el principal', () => {
    const stock = Array.from({ length: 12 }, (_, i) => coche(i + 1))
    const { principal, siguientes } = prepararPortada(stock, null)

    expect(siguientes).toHaveLength(8)
    expect(ids(siguientes)).not.toContain(principal?.id)
  })

  it('agrupa el Stock por carrocería, primero la que tiene más', () => {
    const stock = [coche(1, { carroceria: 'coupe' }), coche(2), coche(3)]
    const { carrocerias } = prepararPortada(stock, null)

    expect(carrocerias.map(({ valor, total }) => [valor, total])).toEqual([
      ['suv', 2],
      ['coupe', 1],
    ])
  })

  it('la carrocería se ilustra con un Vehículo distinto del principal, si lo hay', () => {
    const stock = [coche(1, { carroceria: 'coupe' }), coche(2), coche(3)]
    const muestras = Object.fromEntries(
      prepararPortada(stock, 3).carrocerias.map(({ valor, muestra }) => [valor, muestra.id]),
    )

    expect(muestras).toEqual({ suv: 2, coupe: 1 })
    expect(prepararPortada([coche(1)], null).carrocerias[0].muestra.id).toBe(1)
  })

  it('sin Stock no hay nada que mostrar', () => {
    expect(prepararPortada([], 1)).toEqual({ principal: null, siguientes: [], carrocerias: [] })
  })
})
