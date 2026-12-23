import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { limpiarDemo, sembrarDemo } from '../../seed/demo'
import config from '../../src/payload.config'

let payload: Payload
let manualId: number

const contar = async () => ({
  vehiculos: (await payload.count({ collection: 'vehiculos' })).totalDocs,
  media: (await payload.count({ collection: 'media' })).totalDocs,
  solicitudes: (await payload.count({ collection: 'solicitudes' })).totalDocs,
})

const vehiculosDemo = async () => {
  const { docs } = await payload.find({
    collection: 'vehiculos',
    where: { id: { not_equals: manualId } },
    pagination: false,
    depth: 0,
  })
  return docs
}

const heroVehiculo = async () =>
  (await payload.findGlobal({ slug: 'configuracion', depth: 0 })).heroVehiculo

let inicial: Awaited<ReturnType<typeof contar>>

beforeAll(async () => {
  payload = await getPayload({ config })
  // Lo que el personal ya tenía en el panel antes de sembrar.
  const foto = await payload.create({
    collection: 'media',
    data: { alt: 'Foto subida a mano' },
    file: {
      data: Buffer.from(
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
        'base64',
      ),
      name: 'manual.png',
      mimetype: 'image/png',
      size: 70,
    },
  })
  const manual = await payload.create({
    collection: 'vehiculos',
    data: {
      marca: 'Audi',
      modelo: 'Q7',
      estadoComercial: 'disponible',
      carroceria: 'suv',
      anio: 2020,
      kilometros: 50000,
      combustible: 'diesel',
      transmision: 'automatico',
      precio: 45000,
      fotoPrincipal: foto.id,
      _status: 'published',
    },
  })
  manualId = manual.id
  await payload.updateGlobal({ slug: 'configuracion', data: { telefono: '600 123 123' } })
  inicial = await contar()

  await sembrarDemo(payload)
}, 60_000)

afterAll(async () => {
  await payload?.destroy()
})

// Los pasos comparten base y van en orden: sembrar, volver a sembrar, limpiar.
describe('datos de demostración', () => {
  it('siembra 12 Vehículos publicados: 8 disponibles, 2 reservados y 2 vendidos', async () => {
    const docs = await vehiculosDemo()
    const en = (estado: string) => docs.filter((v) => v.estadoComercial === estado).length

    expect(docs.every((v) => v._status === 'published')).toBe(true)
    expect([en('disponible'), en('reservado'), en('vendido')]).toEqual([8, 2, 2])
  })

  it('marca 4 Destacados, todos disponibles, y elige un vehículo principal', async () => {
    const docs = await vehiculosDemo()
    const destacados = docs.filter((v) => v.destacado)

    expect(destacados.map((v) => v.estadoComercial)).toEqual(Array(4).fill('disponible'))
    expect(docs.map((v) => v.id)).toContain(await heroVehiculo())
  })

  it('al repetirse no duplica nada y devuelve los datos a su estado original', async () => {
    const antes = await contar()
    const [original] = await vehiculosDemo()
    await payload.update({
      collection: 'vehiculos',
      id: original.id,
      data: { precio: 1, estadoComercial: 'vendido', galeria: [], meta: { title: 'Cambiado' } },
    })

    await sembrarDemo(payload)

    expect(await contar()).toEqual(antes)
    const restaurado = await payload.findByID({
      collection: 'vehiculos',
      id: original.id,
      depth: 0,
    })
    expect(restaurado.precio).toBe(original.precio)
    expect(restaurado.estadoComercial).toBe(original.estadoComercial)
    expect(restaurado.galeria?.length).toBe(original.galeria?.length)
    expect(restaurado.meta?.title ?? null).toBeNull()
  })

  it('respeta el vehículo principal que haya elegido el personal', async () => {
    await payload.updateGlobal({ slug: 'configuracion', data: { heroVehiculo: manualId } })
    await sembrarDemo(payload)
    expect(await heroVehiculo()).toBe(manualId)
  })

  it('no borra una foto de demostración que use un Vehículo creado a mano', async () => {
    const [demo] = await vehiculosDemo()
    const manual = await payload.findByID({ collection: 'vehiculos', id: manualId, depth: 0 })
    await payload.update({
      collection: 'vehiculos',
      id: manualId,
      data: { fotoPrincipal: demo.fotoPrincipal },
    })

    await limpiarDemo(payload)

    const despues = await payload.findByID({ collection: 'vehiculos', id: manualId, depth: 0 })
    expect(despues.fotoPrincipal).toBe(demo.fotoPrincipal)
    await payload.update({
      collection: 'vehiculos',
      id: manualId,
      data: { fotoPrincipal: manual.fotoPrincipal },
    })
  })

  it('al limpiar quita solo lo sembrado y vacía el vehículo principal si era de demostración', async () => {
    await payload.updateGlobal({ slug: 'configuracion', data: { heroVehiculo: null } })
    await sembrarDemo(payload)
    expect(await heroVehiculo()).not.toBeNull()

    await limpiarDemo(payload)

    expect(await contar()).toEqual(inicial)
    expect((await payload.findByID({ collection: 'vehiculos', id: manualId })).titulo).toBe(
      'Audi Q7',
    )
    const configuracion = await payload.findGlobal({ slug: 'configuracion', depth: 0 })
    expect(configuracion.heroVehiculo ?? null).toBeNull()
    expect(configuracion.telefono).toBe('600 123 123')
  })
})
