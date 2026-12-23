import { describe, expect, it } from 'vitest'

import {
  buildVehiculosWhere,
  buildWhatsAppLink,
  buildWhatsAppLinkGenerico,
  destacadosWhere,
  leerFiltros,
  ordenarVehiculos,
  vehiculosSimilares,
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

describe('buildWhatsAppLink', () => {
  const m4 = { marca: 'BMW', modelo: 'M4', version: 'Competition' }
  const url = 'https://ejemplo.es/vehiculos/bmw-m4-competition-2021'

  it('abre wa.me con un mensaje que identifica el Vehículo y enlaza su Ficha', () => {
    const enlace = new URL(buildWhatsAppLink(m4, '+34 631 346 036', url)!)

    expect(enlace.origin + enlace.pathname).toBe('https://wa.me/34631346036')
    expect(enlace.searchParams.get('text')).toBe(
      'Hola, me interesa el BMW M4 Competition: https://ejemplo.es/vehiculos/bmw-m4-competition-2021',
    )
  })

  it.each([null, undefined, ''])('omite la versión si no la tiene (%j)', (version) => {
    const enlace = new URL(buildWhatsAppLink({ ...m4, version }, '34631346036', url)!)

    expect(enlace.searchParams.get('text')).toBe(`Hola, me interesa el BMW M4: ${url}`)
  })

  it('conserva los caracteres especiales del nombre', () => {
    const enlace = new URL(
      buildWhatsAppLink({ marca: 'Citroën', modelo: 'C4 & DS', version: '100% #1' }, '34631346036', url)!,
    )

    expect(enlace.searchParams.get('text')).toContain('Citroën C4 & DS 100% #1')
  })

  it('sin número no hay enlace', () => {
    expect(buildWhatsAppLink(m4, null, url)).toBeNull()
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

describe('vehiculosSimilares', () => {
  type Candidato = Parameters<typeof vehiculosSimilares>[0]

  /** Por defecto, un Vehículo del Stock que no se parece en nada al de la Ficha. */
  const candidato = (id: number, datos: Partial<Candidato> = {}): Candidato => ({
    id,
    marca: 'Seat',
    carroceria: 'familiar',
    precio: 10000,
    estadoComercial: 'disponible',
    _status: 'published',
    createdAt: '2026-01-01T00:00:00.000Z',
    ...datos,
  })
  const ficha = candidato(1, { marca: 'BMW', carroceria: 'coupe', precio: 40000 })
  const parecido = { marca: 'BMW', precio: 40000 }
  const dia = (n: number) => ({ createdAt: `2026-02-0${n}T00:00:00.000Z` })
  const ids = (candidatos: Candidato[], vehiculo = ficha) =>
    vehiculosSimilares(vehiculo, candidatos).map(({ id }) => id)
  /** Cuatro que no cumplen el criterio pero son más recientes: ocupan los huecos que queden. */
  const relleno = [11, 12, 13, 14].map((id) => candidato(id, dia(9)))

  it.each([
    ['misma marca', { marca: 'BMW', carroceria: 'suv', precio: 40000 }],
    ['misma carrocería', { marca: 'Audi', carroceria: 'coupe', precio: 40000 }],
    ['un 25 % más barato', { marca: 'BMW', precio: 30000 }],
    ['un 25 % más caro', { marca: 'BMW', precio: 50000 }],
    ['reservado, que sigue en el Stock', { ...parecido, estadoComercial: 'reservado' }],
  ] as [string, Partial<Candidato>][])('prefiere uno con %s a otros más recientes', (_caso, datos) => {
    expect(ids([...relleno, candidato(2, datos)])[0]).toBe(2)
  })

  it.each([
    ['otra marca y otra carrocería', { precio: 40000 }],
    ['precio por debajo del 25 %', { marca: 'BMW', precio: 29999 }],
    ['precio por encima del 25 %', { marca: 'BMW', precio: 50001 }],
  ] as [string, Partial<Candidato>][])('no da preferencia a uno con %s', (_caso, datos) => {
    expect(ids([...relleno, candidato(2, datos)])).not.toContain(2)
  })

  it('muestra como máximo 4, los últimos publicados', () => {
    const candidatos = [3, 6, 2, 5, 4].map((n) => candidato(n, { ...parecido, ...dia(n) }))

    expect(ids(candidatos)).toEqual([6, 5, 4, 3])
  })

  it('si no llegan a 4, completa con los últimos publicados', () => {
    expect(
      ids([
        candidato(2, { ...parecido, ...dia(1) }),
        candidato(3, dia(2)),
        candidato(4, dia(5)),
        candidato(5, dia(3)),
        candidato(6, dia(4)),
      ]),
    ).toEqual([2, 4, 6, 5])
  })

  it.each([
    ['vendidos', { estadoComercial: 'vendido' }],
    ['borradores', { _status: 'draft' }],
  ] as [string, Partial<Candidato>][])('nunca muestra %s, ni parecidos ni de relleno', (_caso, fuera) => {
    expect(ids([candidato(2, { ...parecido, ...fuera }), candidato(3, fuera), candidato(4)])).toEqual([4])
  })

  it('no incluye el propio Vehículo', () => {
    expect(ids([ficha, candidato(2)])).toEqual([2])
  })

  it('también funciona desde la Ficha de un vendido', () => {
    const vendido = { ...ficha, estadoComercial: 'vendido' as const }

    expect(ids([vendido, candidato(2, parecido)], vendido)).toEqual([2])
  })

  it('sin candidatos no hay similares', () => {
    expect(ids([])).toEqual([])
  })
})
