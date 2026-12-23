import { describe, expect, it } from 'vitest'

import {
  buildVehiculosWhere,
  buildWhatsAppLinkGenerico,
  destacadosWhere,
  leerFiltros,
  ordenarVehiculos,
} from '../../src/lib/catalogo'

describe('destacadosWhere', () => {
  it('pide solo Destacados publicados y del Stock (disponible o reservado)', () => {
    expect(destacadosWhere()).toEqual({
      and: [
        { _status: { equals: 'published' } },
        { estadoComercial: { in: ['disponible', 'reservado'] } },
        { destacado: { equals: true } },
      ],
    })
  })
})

describe('buildWhatsAppLinkGenerico', () => {
  it('abre wa.me con un mensaje precargado que no menciona ningún Vehículo', () => {
    const url = new URL(buildWhatsAppLinkGenerico('34631346036')!)

    expect(url.origin + url.pathname).toBe('https://wa.me/34631346036')
    expect(url.searchParams.get('text')).toBe(
      'Hola, me gustaría recibir información sobre vuestros vehículos.',
    )
  })

  it.each(['+34 631 346 036', '0034 631-346-036', '(34) 631.346.036'])(
    'acepta el número tal como se escribe en el panel: %s',
    (telefono) => {
      expect(buildWhatsAppLinkGenerico(telefono)).toMatch(/^https:\/\/wa\.me\/34631346036\?/)
    },
  )

  it('añade el prefijo de España a un móvil escrito sin él', () => {
    expect(buildWhatsAppLinkGenerico('631 346 036')).toMatch(/^https:\/\/wa\.me\/34631346036\?/)
  })

  it.each([undefined, null, '', '   ', 'pendiente'])('sin número (%s) no hay enlace', (telefono) => {
    expect(buildWhatsAppLinkGenerico(telefono)).toBeNull()
  })
})

describe('buildVehiculosWhere', () => {
  it('sin filtros pide el Stock: publicado y disponible o reservado, nunca vendido', () => {
    expect(buildVehiculosWhere({})).toEqual({
      and: [
        { _status: { equals: 'published' } },
        { estadoComercial: { in: ['disponible', 'reservado'] } },
      ],
    })
  })

  it('pide los vendidos publicados solo si se solicita el Archivo de vendidos', () => {
    expect(buildVehiculosWhere({}, { archivoDeVendidos: true })).toEqual({
      and: [{ _status: { equals: 'published' } }, { estadoComercial: { equals: 'vendido' } }],
    })
  })

  it.each([
    [{ marca: 'BMW' }, { marca: { equals: 'BMW' } }],
    [{ modelo: 'M4' }, { modelo: { equals: 'M4' } }],
    [{ precioMin: 20000 }, { precio: { greater_than_equal: 20000 } }],
    [{ precioMax: 50000 }, { precio: { less_than_equal: 50000 } }],
    [{ anioMin: 2018 }, { anio: { greater_than_equal: 2018 } }],
    [{ anioMax: 2022 }, { anio: { less_than_equal: 2022 } }],
    [{ kmMax: 80000 }, { kilometros: { less_than_equal: 80000 } }],
    [{ kmMax: 0 }, { kilometros: { less_than_equal: 0 } }],
    [{ potenciaMin: 300 }, { potenciaCV: { greater_than_equal: 300 } }],
    [{ combustible: 'diesel' }, { combustible: { equals: 'diesel' } }],
    [{ transmision: 'manual' }, { transmision: { equals: 'manual' } }],
    [{ distintivo: 'eco' }, { distintivoAmbiental: { equals: 'eco' } }],
    [{ carroceria: 'suv' }, { carroceria: { equals: 'suv' } }],
    [{ traccion: 'total' }, { traccion: { equals: 'total' } }],
  ])('añade el filtro %j a las condiciones del Stock', (filtros, condicion) => {
    expect(buildVehiculosWhere(filtros)).toEqual({
      and: [
        { _status: { equals: 'published' } },
        { estadoComercial: { in: ['disponible', 'reservado'] } },
        condicion,
      ],
    })
  })

  it('exige todos los filtros a la vez', () => {
    const { and } = buildVehiculosWhere({ marca: 'BMW', precioMin: 20000, precioMax: 50000 })

    expect(and).toEqual(
      expect.arrayContaining([
        { marca: { equals: 'BMW' } },
        { precio: { greater_than_equal: 20000 } },
        { precio: { less_than_equal: 50000 } },
      ]),
    )
  })

  describe('búsqueda libre', () => {
    const enTexto = (palabra: string) => [
      { marca: { contains: palabra } },
      { modelo: { contains: palabra } },
      { version: { contains: palabra } },
    ]
    /** Condiciones que añade la búsqueda, sin las dos del Stock. */
    const condicionesDe = (q: string) => buildVehiculosWhere({ q }).and!.slice(2)

    it('«BMW automático gasolina» exige cada palabra, en el nombre o en las características', () => {
      expect(condicionesDe('BMW automático gasolina')).toEqual([
        { or: enTexto('BMW') },
        { or: [...enTexto('automático'), { transmision: { in: ['automatico'] } }] },
        { or: [...enTexto('gasolina'), { combustible: { in: ['gasolina'] } }] },
      ])
    })

    it.each([
      ['DIESEL', { combustible: { in: ['diesel'] } }],
      ['automática', { transmision: { in: ['automatico'] } }],
      ['híbridos', { combustible: { in: ['hibrido', 'hibrido_enchufable'] } }],
      ['todoterreno', { carroceria: { in: ['suv'] } }],
      ['pickup', { carroceria: { in: ['pickup'] } }],
      ['4x4', { traccion: { in: ['total'] } }],
    ])('reconoce «%s» sin exigir mayúsculas, tildes, género ni número', (q, condicion) => {
      expect(condicionesDe(q)).toEqual([{ or: [...enTexto(q), condicion] }])
    })

    it('ignora los espacios sobrantes', () => {
      expect(condicionesDe('  Range   Rover ')).toEqual([
        { or: enTexto('Range') },
        { or: enTexto('Rover') },
      ])
    })

    it('ignora la puntuación suelta, pero no la que forma parte del nombre', () => {
      expect(condicionesDe('Mercedes-Benz, - (1.4)')).toEqual([
        { or: enTexto('Mercedes-Benz') },
        { or: enTexto('1.4') },
      ])
    })

    it('se combina con el resto de filtros', () => {
      expect(buildVehiculosWhere({ q: 'M4', precioMax: 50000 }).and).toEqual(
        expect.arrayContaining([{ or: enTexto('M4') }, { precio: { less_than_equal: 50000 } }]),
      )
    })
  })
})

describe('ordenarVehiculos', () => {
  it.each([
    ['recientes', ['-createdAt']],
    ['precio-asc', ['precio', '-createdAt']],
    ['precio-desc', ['-precio', '-createdAt']],
    ['anio-desc', ['-anio', '-createdAt']],
    ['km-asc', ['kilometros', '-createdAt']],
  ] as const)('%s: a igualdad, primero lo último publicado', (orden, sort) => {
    expect(ordenarVehiculos(orden)).toEqual(sort)
  })

  it('por defecto muestra primero lo último publicado', () => {
    expect(ordenarVehiculos()).toEqual(['-createdAt'])
  })
})

describe('leerFiltros', () => {
  it('lee de la URL todos los filtros, la búsqueda y el orden', () => {
    expect(
      leerFiltros({
        q: 'automático',
        marca: 'BMW',
        modelo: 'M4',
        precioMin: '20000',
        precioMax: '50000',
        anioMin: '2015',
        anioMax: '2022',
        kmMax: '80000',
        potenciaMin: '300',
        combustible: 'gasolina',
        transmision: 'automatico',
        distintivo: 'c',
        carroceria: 'coupe',
        traccion: 'trasera',
        orden: 'precio-asc',
      }),
    ).toEqual({
      q: 'automático',
      marca: 'BMW',
      modelo: 'M4',
      precioMin: 20000,
      precioMax: 50000,
      anioMin: 2015,
      anioMax: 2022,
      kmMax: 80000,
      potenciaMin: 300,
      combustible: 'gasolina',
      transmision: 'automatico',
      distintivo: 'c',
      carroceria: 'coupe',
      traccion: 'trasera',
      orden: 'precio-asc',
    })
  })

  it.each([
    ['campos vacíos del formulario', { q: '  ', marca: '', precioMin: '', combustible: '' }],
    ['números que no lo son', { precioMin: 'barato', potenciaMin: '1.5', anioMin: '-5', kmMax: '1e9', precioMax: '9'.repeat(40) }],
    ['opciones inexistentes', { combustible: 'carbon', distintivo: 'x', orden: 'toString' }],
    ['parámetros ajenos al catálogo', { utm_source: 'google', estadoComercial: 'vendido' }],
  ])('descarta %s', (_caso, params) => {
    expect(leerFiltros(params)).toEqual({})
  })

  it.each(['30.000', '30 000', '30000 €', '30.000,50', '30.000 km', '30000CV'])('entiende la cifra escrita como «%s»', (precioMax) => {
    expect(leerFiltros({ precioMax })).toEqual({ precioMax: 30000 })
  })

  it('si un parámetro se repite, usa el primero', () => {
    expect(leerFiltros({ marca: ['BMW', 'Audi'] })).toEqual({ marca: 'BMW' })
  })

  it('quita los caracteres que Postgres no admite y acorta los textos desmedidos', () => {
    expect(leerFiltros({ q: 'BM\u0000W', marca: 'a'.repeat(500) })).toEqual({
      q: 'BMW',
      marca: 'a'.repeat(100),
    })
  })
})
