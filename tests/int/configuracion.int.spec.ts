import { getPayload, type Payload } from 'payload'
import sharp from 'sharp'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import config from '../../src/payload.config'

let payload: Payload

beforeAll(async () => {
  payload = await getPayload({ config })
})

afterAll(async () => {
  await payload?.destroy()
})

describe('Configuración del sitio', () => {
  it('guarda la foto de la sección «Vehículo a la carta»', async () => {
    const data = await sharp({
      create: { width: 60, height: 40, channels: 3, background: '#15181d' },
    })
      .png()
      .toBuffer()
    const foto = await payload.create({
      collection: 'media',
      data: { alt: 'Coche visto desde atrás' },
      file: { data, mimetype: 'image/png', name: 'carta-prueba.png', size: data.length },
    })

    await payload.updateGlobal({ slug: 'configuracion', data: { cartaFoto: foto.id } })
    const { cartaFoto } = await payload.findGlobal({ slug: 'configuracion', depth: 1 })

    expect(cartaFoto).toMatchObject({ id: foto.id, alt: 'Coche visto desde atrás' })
  })
})
