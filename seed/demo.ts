import path from 'path'
import type { Payload } from 'payload'
import { fileURLToPath } from 'url'

import type { Solicitude, Vehiculo } from '../src/payload-types'
import {
  SLUG_PRINCIPAL,
  solicitudesDemo,
  vehiculosDemo,
  type SolicitudDemo,
  type VehiculoDemo,
} from './datos'

const carpetaFotos = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'fotos')

const slugs = vehiculosDemo.map((v) => v.slug)
const emails = solicitudesDemo.map((s) => s.email)
const nombresFoto = vehiculosDemo.flatMap((v) => v.fotos.map((_, i) => `${v.slug}-${i + 1}`))

const texto = (parrafos: string[]): Vehiculo['descripcion'] => ({
  root: {
    type: 'root',
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
    children: parrafos.map((text) => ({
      type: 'paragraph',
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
      children: [
        { type: 'text', text, detail: 0, format: 0, mode: 'normal', style: '', version: 1 },
      ],
    })),
  },
})

/**
 * Fotos ya sembradas, por nombre. Payload añade «-1», «-2»… al fichero si ese
 * nombre ya existe en disco, así que se admite ese sufijo.
 */
async function fotosSembradas(payload: Payload): Promise<Map<string, number>> {
  const { docs } = await payload.find({
    collection: 'media',
    where: { filename: { like: 'demo-' } },
    pagination: false,
    depth: 0,
  })
  const buscar = (nombre: string) =>
    docs.find((m) => new RegExp(`^${nombre}(-\\d+)?\\.webp$`).test(m.filename ?? ''))
  return new Map(
    nombresFoto.flatMap((nombre) => {
      const foto = buscar(nombre)
      return foto ? [[nombre, foto.id] as const] : []
    }),
  )
}

async function sembrarVehiculo(
  payload: Payload,
  { fotos, parrafos, extras, ...datos }: VehiculoDemo,
  existentes: Map<string, number>,
): Promise<void> {
  const ids: number[] = []
  for (const [i, alt] of fotos.entries()) {
    const nombre = `${datos.slug}-${i + 1}`
    const id = existentes.get(nombre)
    const foto = id
      ? await payload.update({ collection: 'media', id, data: { alt } })
      : await payload.create({
          collection: 'media',
          data: { alt },
          filePath: path.join(carpetaFotos, `${nombre}.webp`),
        })
    ids.push(foto.id)
  }

  const data = {
    // Los campos opcionales van explícitos para deshacer lo que se editara en el panel.
    ordenDestacado: null,
    cilindrada: null,
    meta: { title: null, description: null, image: null },
    ...datos,
    descripcion: texto(parrafos),
    equipamiento: extras.map((item) => ({ item })),
    fotoPrincipal: ids[0],
    galeria: ids.slice(1).map((imagen) => ({ imagen })),
    _status: 'published' as const,
  }

  const { docs } = await payload.find({
    collection: 'vehiculos',
    where: { slug: { equals: datos.slug } },
    limit: 1,
    depth: 0,
  })
  if (docs[0]) await payload.update({ collection: 'vehiculos', id: docs[0].id, data })
  else await payload.create({ collection: 'vehiculos', data })
}

async function sembrarSolicitud(
  payload: Payload,
  { vehiculoSlug, notas = [], ...datos }: SolicitudDemo,
): Promise<void> {
  const vehiculo = vehiculoSlug
    ? (
        await payload.find({
          collection: 'vehiculos',
          where: { slug: { equals: vehiculoSlug } },
          limit: 1,
          depth: 0,
        })
      ).docs[0]
    : undefined
  if (vehiculoSlug && !vehiculo) throw new Error(`No existe el vehículo «${vehiculoSlug}».`)

  const data: Omit<Solicitude, 'id' | 'createdAt' | 'updatedAt'> = {
    ...datos,
    vehiculo: vehiculo?.id ?? null,
    consentimiento: true,
    notasInternas: notas.map((nota) => ({ nota })),
  }

  const { docs } = await payload.find({
    collection: 'solicitudes',
    where: { email: { equals: datos.email } },
    limit: 1,
    depth: 0,
  })
  if (docs[0]) await payload.update({ collection: 'solicitudes', id: docs[0].id, data })
  else await payload.create({ collection: 'solicitudes', data })
}

/** Crea los datos de demostración o, si ya existen, los devuelve a su estado original. */
export async function sembrarDemo(payload: Payload): Promise<void> {
  const existentes = await fotosSembradas(payload)
  await Promise.all(vehiculosDemo.map((v) => sembrarVehiculo(payload, v, existentes)))
  for (const solicitud of solicitudesDemo) await sembrarSolicitud(payload, solicitud)

  const { heroVehiculo } = await payload.findGlobal({ slug: 'configuracion', depth: 0 })
  if (heroVehiculo) return
  const { docs } = await payload.find({
    collection: 'vehiculos',
    where: { slug: { equals: SLUG_PRINCIPAL } },
    limit: 1,
    depth: 0,
  })
  await payload.updateGlobal({ slug: 'configuracion', data: { heroVehiculo: docs[0].id } })
}

/** Borra solo lo que creó sembrarDemo. El vehículo principal queda vacío si era de demostración. */
export async function limpiarDemo(payload: Payload): Promise<void> {
  const fotos = [...(await fotosSembradas(payload)).values()]

  await borrar(payload, 'solicitudes', { email: { in: emails } })
  await borrar(payload, 'vehiculos', { slug: { in: slugs } })

  // El personal puede haber usado una foto de demostración en un Vehículo propio.
  const { docs: enUso } = await payload.find({
    collection: 'vehiculos',
    where: { or: [{ fotoPrincipal: { in: fotos } }, { 'galeria.imagen': { in: fotos } }] },
    pagination: false,
    depth: 0,
  })
  const usadas = new Set(
    enUso.flatMap((v) => [v.fotoPrincipal, ...(v.galeria ?? []).map((g) => g.imagen)]),
  )
  await borrar(payload, 'media', { id: { in: fotos.filter((id) => !usadas.has(id)) } })
}

async function borrar(
  payload: Payload,
  collection: 'media' | 'solicitudes' | 'vehiculos',
  where: Parameters<Payload['find']>[0]['where'],
): Promise<void> {
  // El borrado múltiple devuelve los fallos en vez de lanzarlos.
  const { errors } = await payload.delete({ collection, where: where ?? {} })
  if (errors.length) {
    throw new Error(`No se pudo borrar en ${collection}: ${errors.map((e) => e.message).join('; ')}`)
  }
}
