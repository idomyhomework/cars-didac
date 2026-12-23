import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import config from '../../src/payload.config'

let payload: Payload

beforeAll(async () => {
  payload = await getPayload({ config })
})

afterAll(async () => {
  await payload?.destroy()
})

describe('Local API contra la base de datos de test', () => {
  it('crea un Vehículo en borrador y lo lee de vuelta', async () => {
    const creado = await payload.create({
      collection: 'vehiculos',
      draft: true,
      data: {
        marca: 'Porsche',
        modelo: '911',
        version: 'Carrera S',
        carroceria: 'coupe',
        anio: 2021,
        kilometros: 18000,
        combustible: 'gasolina',
        transmision: 'automatico',
        precio: 129900,
      },
    })

    const leido = await payload.findByID({
      collection: 'vehiculos',
      id: creado.id,
      draft: true,
    })

    expect(leido.titulo).toBe('Porsche 911 Carrera S')
    expect(leido.estadoComercial).toBe('disponible')
    expect(leido._status).toBe('draft')
  })
})
