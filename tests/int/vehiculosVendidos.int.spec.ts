import { getPayload, type Payload } from 'payload'
import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import sharp from 'sharp'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import PortadaPage from '../../src/app/(frontend)/page'
import CatalogoPage from '../../src/app/(frontend)/vehiculos/page'
import VendidosPage from '../../src/app/(frontend)/vehiculos-vendidos/page'
import config from '../../src/payload.config'
import type { Vehiculo } from '../../src/payload-types'

let payload: Payload
let fotoId: number

const crear = (modelo: string, datos: Pick<Vehiculo, 'estadoComercial' | '_status'>) =>
  payload.create({
    collection: 'vehiculos',
    data: {
      marca: 'Prueba',
      modelo,
      slug: `prueba-${modelo}`,
      carroceria: 'suv',
      anio: 2020,
      kilometros: 50000,
      combustible: 'diesel',
      transmision: 'automatico',
      precio: 45000,
      destacado: true,
      fotoPrincipal: fotoId,
      ...datos,
    },
  })

/** Fichas de prueba que enlaza una página, sin repetir y en orden de aparición. */
const fichasEnlazadas = async (pagina: Promise<ReactNode>) => {
  const html = renderToStaticMarkup(await pagina)
  return [...new Set([...html.matchAll(/href="\/vehiculos\/prueba-([\w-]+)"/g)].map(([, m]) => m))]
}

beforeAll(async () => {
  payload = await getPayload({ config })
  const data = await sharp({
    create: { width: 60, height: 40, channels: 3, background: '#15181d' },
  })
    .png()
    .toBuffer()
  const foto = await payload.create({
    collection: 'media',
    data: { alt: 'Foto de prueba' },
    file: { data, mimetype: 'image/png', name: 'vendidos-prueba.png', size: data.length },
  })
  fotoId = foto.id

  await crear('disponible', { estadoComercial: 'disponible', _status: 'published' })
  await crear('reservado', { estadoComercial: 'reservado', _status: 'published' })
  await crear('vendido', { estadoComercial: 'vendido', _status: 'published' })
  await crear('vendido-oculto', { estadoComercial: 'vendido', _status: 'draft' })
})

// Los ficheros comparten base: no dejar Vehículos que otras pruebas puedan contar.
afterAll(async () => {
  await payload?.delete({ collection: 'vehiculos', where: { marca: { equals: 'Prueba' } } })
  if (fotoId) await payload.delete({ collection: 'media', id: fotoId })
  await payload?.destroy()
})

describe('Archivo de vendidos', () => {
  it('enlaza solo las Fichas de los Vehículos vendidos y publicados', async () => {
    expect(await fichasEnlazadas(VendidosPage())).toEqual(['vendido'])
  })

  it.each([
    ['el catálogo', () => CatalogoPage({ searchParams: Promise.resolve({}) })],
    ['la portada, aunque sean Destacados', () => PortadaPage()],
  ])('los vendidos no aparecen en %s', async (_caso, pagina) => {
    expect((await fichasEnlazadas(pagina())).sort()).toEqual(['disponible', 'reservado'])
  })
})
