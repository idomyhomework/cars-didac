import config from '@payload-config'
import {
  type JSXConvertersFunction,
  LinkJSXConverter,
  RichText,
} from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import React, { cache } from 'react'

import { Compartir } from '@/components/Compartir'
import { EnlaceTelefono } from '@/components/EnlaceTelefono'
import { type Foto, GaleriaFotos } from '@/components/GaleriaFotos'
import { IconoWhatsApp } from '@/components/iconos'
import { TarjetaVehiculo } from '@/components/TarjetaVehiculo'
import {
  carroceriaOptions,
  combustibleOptions,
  distintivoOptions,
  estadoComercialOptions,
  etiqueta,
  serviciosOptions,
  traccionOptions,
  transmisionOptions,
} from '@/fields/options'
import {
  buildVehiculosWhere,
  buildWhatsAppLink,
  nombreVehiculo,
  ordenarVehiculos,
  vehiculosSimilares,
} from '@/lib/catalogo'
import { getConfiguracion } from '@/lib/configuracion'
import { formatearNumero, formatearPrecio } from '@/lib/formato'
import { urlAbsoluta } from '@/lib/sitio'
import type { Media, Vehiculo } from '@/payload-types'

type Props = { params: Promise<{ slug: string }> }

/**
 * Cualquier Vehículo publicado, también los vendidos: su URL no deja de funcionar.
 * Con `cache`, la página y sus metadatos comparten la misma lectura.
 */
const getVehiculo = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'vehiculos',
    where: { and: [{ _status: { equals: 'published' } }, { slug: { equals: slug } }] },
    depth: 1,
    limit: 1,
  })
  return docs[0] ?? null
})

async function getSimilares(vehiculo: Vehiculo) {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'vehiculos',
    where: buildVehiculosWhere({}),
    sort: ordenarVehiculos(),
    depth: 1,
    pagination: false,
  })
  return vehiculosSimilares(vehiculo, docs)
}

const esMedia = (imagen: number | Media | null | undefined): imagen is Media =>
  typeof imagen === 'object' && imagen !== null

/** Foto principal y galería, sin repetir la principal si también está en la galería. */
function getFotos({ fotoPrincipal, galeria }: Vehiculo): Foto[] {
  const imagenes = [fotoPrincipal, ...(galeria ?? []).map(({ imagen }) => imagen)].filter(esMedia)
  return [...new Map(imagenes.map((imagen) => [imagen.id, imagen])).values()].flatMap(
    ({ id, alt, url, sizes }) =>
      url
        ? [
            {
              id,
              alt,
              src: sizes?.gallery?.url ?? url,
              miniatura: sizes?.thumbnail?.url ?? url,
              ampliada: url,
            },
          ]
        : [],
  )
}

type Dato = [nombre: string, valor: string | null | undefined]

const conUnidad = (valor: number | null | undefined, unidad: string) =>
  valor ? `${formatearNumero(valor)} ${unidad}` : null

const getResumen = (vehiculo: Vehiculo): Dato[] => [
  ['Año', String(vehiculo.anio)],
  ['Kilómetros', `${formatearNumero(vehiculo.kilometros)} km`],
  ['Potencia', conUnidad(vehiculo.potenciaCV, 'CV')],
  ['Combustible', etiqueta(combustibleOptions, vehiculo.combustible)],
  ['Cambio', etiqueta(transmisionOptions, vehiculo.transmision)],
]

const getOtrosDatos = (vehiculo: Vehiculo): Dato[] => [
  ['Carrocería', etiqueta(carroceriaOptions, vehiculo.carroceria)],
  ['Tracción', etiqueta(traccionOptions, vehiculo.traccion)],
  ['Cilindrada', conUnidad(vehiculo.cilindrada, 'cc')],
  ['Distintivo ambiental', etiqueta(distintivoOptions, vehiculo.distintivoAmbiental)],
  ['Puertas', vehiculo.puertas ? String(vehiculo.puertas) : null],
  ['Plazas', vehiculo.plazas ? String(vehiculo.plazas) : null],
]

function Datos({ datos }: { datos: Dato[] }) {
  return (
    <dl className="datos">
      {datos
        .filter(([, valor]) => valor)
        .map(([nombre, valor]) => (
          <div key={nombre}>
            <dt>{nombre}</dt>
            <dd>{valor}</dd>
          </div>
        ))}
    </dl>
  )
}

/** Garantía con su duración, si se conoce, y el resto de servicios que incluye el Vehículo. */
function getServicios({ garantiaMeses, servicios }: Vehiculo): string[] {
  const garantia = garantiaMeses
    ? [`Garantía de ${garantiaMeses} ${garantiaMeses === 1 ? 'mes' : 'meses'}`]
    : []
  const resto = serviciosOptions
    .filter(({ value }) => servicios?.some((servicio) => servicio === value))
    .filter(({ value }) => !(value === 'garantia' && garantiaMeses))
    .map(({ label }) => label)
  return [...garantia, ...resto]
}

/** Los enlaces de la descripción a otro Vehículo llevan a su Ficha, si está publicada. */
const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({
    internalDocToHref: ({ linkNode }) => {
      const { relationTo, value } = linkNode.fields.doc ?? {}
      return relationTo === 'vehiculos' &&
        typeof value === 'object' &&
        value._status === 'published' &&
        value.slug
        ? `/vehiculos/${value.slug}`
        : '/vehiculos'
    },
  }),
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const vehiculo = await getVehiculo(slug)
  if (!vehiculo) return {}

  const nombre = nombreVehiculo(vehiculo)
  const title = vehiculo.meta?.title || `${nombre} · PLATINUMDIDACCARS`
  const description =
    vehiculo.meta?.description ||
    `${nombre} de ${vehiculo.anio} con ${formatearNumero(vehiculo.kilometros)} km por ${formatearPrecio(vehiculo.precio)}.`
  const imagen = [vehiculo.meta?.image, vehiculo.fotoPrincipal].find(esMedia)
  const urlImagen = imagen?.sizes?.og?.url ?? imagen?.url

  // Vista previa del enlace al compartirlo en WhatsApp y redes.
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: urlAbsoluta(`/vehiculos/${slug}`),
      locale: 'es_ES',
      images: urlImagen ? [{ url: urlAbsoluta(urlImagen), alt: imagen?.alt }] : [],
    },
  }
}

export default async function FichaPage({ params }: Props) {
  const { slug } = await params
  const vehiculo = await getVehiculo(slug)
  if (!vehiculo) notFound()

  const [configuracion, similares] = await Promise.all([getConfiguracion(), getSimilares(vehiculo)])

  const titulo = nombreVehiculo(vehiculo)
  const url = urlAbsoluta(`/vehiculos/${slug}`)
  const whatsapp = buildWhatsAppLink(vehiculo, configuracion.whatsapp, url)
  const servicios = getServicios(vehiculo)
  const equipamiento = vehiculo.equipamiento ?? []
  const { estadoComercial } = vehiculo

  return (
    <>
      <article className="contenedor ficha">
        <GaleriaFotos fotos={getFotos(vehiculo)} />

        <div className="ficha-resumen">
          <p className={`ficha-estado ficha-estado--${estadoComercial}`}>
            {etiqueta(estadoComercialOptions, estadoComercial)}
          </p>
          <h1>{titulo}</h1>
          <p className="ficha-precio">{formatearPrecio(vehiculo.precio)}</p>
          <Datos datos={getResumen(vehiculo)} />
          {estadoComercial === 'reservado' && (
            <p className="ficha-aviso">
              Otro cliente ha reservado este vehículo. Pregúntanos si vuelve a quedar libre.
            </p>
          )}
          {estadoComercial === 'vendido' && (
            <p className="ficha-aviso">
              Este vehículo ya está vendido. Si buscas uno parecido,{' '}
              <Link href="/vehiculo-a-la-carta">pídelo a la carta</Link>.
            </p>
          )}
          <div className="ficha-contacto">
            {whatsapp && (
              <a className="boton" href={whatsapp} target="_blank" rel="noopener noreferrer">
                <IconoWhatsApp />
                Preguntar por WhatsApp
                <span className="solo-lector"> (se abre en otra ventana)</span>
              </a>
            )}
            <EnlaceTelefono telefono={configuracion.telefono} className="boton boton--contorno" />
          </div>
        </div>

        <div className="ficha-detalle">
          {vehiculo.descripcion && (
            <section>
              <h2>Descripción</h2>
              <RichText className="texto" data={vehiculo.descripcion} converters={converters} />
            </section>
          )}
          {equipamiento.length > 0 && (
            <section>
              <h2>Equipamiento y extras</h2>
              <ul className="ficha-equipamiento">
                {equipamiento.map(({ id, item }) => (
                  <li key={id ?? item}>{item}</li>
                ))}
              </ul>
            </section>
          )}
          <section>
            <h2>Más datos técnicos</h2>
            <Datos datos={getOtrosDatos(vehiculo)} />
          </section>
          {servicios.length > 0 && (
            <section>
              <h2>Garantía y servicios</h2>
              <ul className="ficha-servicios">
                {servicios.map((servicio) => (
                  <li key={servicio}>{servicio}</li>
                ))}
              </ul>
            </section>
          )}
          <Compartir titulo={titulo} url={url} />
        </div>
      </article>

      {similares.length > 0 && (
        <section className="contenedor seccion">
          <div className="seccion-cabecera">
            <h2>Vehículos similares</h2>
            <Link href="/vehiculos">Ver todos los vehículos</Link>
          </div>
          <ul className="rejilla-vehiculos">
            {similares.map((similar) => (
              <li key={similar.id}>
                <TarjetaVehiculo vehiculo={similar} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
