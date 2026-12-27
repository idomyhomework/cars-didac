import config from '@payload-config'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import { BuscadorPortada } from '@/components/BuscadorPortada'
import { Silueta } from '@/components/Silueta'
import { TarjetaVehiculo } from '@/components/TarjetaVehiculo'
import { carroceriaOptions, etiqueta } from '@/fields/options'
import { stockCondiciones } from '@/lib/catalogo'
import { getConfiguracion } from '@/lib/configuracion'
import { prepararPortada } from '@/lib/portada'
import type { Media, Vehiculo } from '@/payload-types'

const servicios = [
  { titulo: 'Garantía', texto: 'Te explicamos con claridad la que incluye cada vehículo.' },
  { titulo: 'Financiación', texto: 'Estudiamos contigo las opciones para tu compra.' },
  { titulo: 'Transporte', texto: 'Podemos llevarte el coche si no estás cerca.' },
  { titulo: 'Cambio de titularidad', texto: 'Te ayudamos con la gestión.' },
]

type Referencia<T> = number | T | null | undefined

const esMedia = (imagen: Referencia<Media>): imagen is Media =>
  typeof imagen === 'object' && imagen !== null

const getId = (referencia: Referencia<{ id: number }>) =>
  typeof referencia === 'object' ? referencia?.id : referencia

async function getStock() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'vehiculos',
    where: { and: stockCondiciones() },
    depth: 1,
    pagination: false,
  })
  return docs
}

/** La elegida en el panel o, si no hay, otra foto del vehículo principal. */
async function getFotoCarta(elegida: Referencia<Media>, principal: Vehiculo | null) {
  const id = getId(elegida)
  if (id) {
    const payload = await getPayload({ config })
    const foto = await payload.findByID({ collection: 'media', id, disableErrors: true })
    if (foto?.url) return foto
  }
  const fotos = [...(principal?.galeria ?? []).map(({ imagen }) => imagen), principal?.fotoPrincipal]
  return fotos.find(esMedia) ?? null
}

export default async function HomePage() {
  const [configuracion, stock] = await Promise.all([getConfiguracion(), getStock()])
  const { principal, siguientes, carrocerias } = prepararPortada(
    stock,
    getId(configuracion.heroVehiculo),
  )
  const foto = esMedia(principal?.fotoPrincipal) ? principal.fotoPrincipal : null
  const fotoCarta = await getFotoCarta(configuracion.cartaFoto, principal)

  return (
    <>
      <section className="hero">
        <div className="hero-texto">
          <h1>{configuracion.heroTitular || 'Encuentra tu próximo vehículo'}</h1>
          <p>
            {configuracion.heroSubtitulo ||
              'Vehículos de ocasión seleccionados, con la máxima garantía.'}
          </p>
          <div className="hero-acciones">
            <Link className="boton boton--claro" href="/vehiculos">
              Ver vehículos
            </Link>
            {principal && foto && (
              <Link className="hero-ficha" href={`/vehiculos/${principal.slug}`}>
                El de la foto: {principal.marca} {principal.modelo}
              </Link>
            )}
          </div>
        </div>
        <div className="hero-imagen">
          {foto?.url ? (
            <Image
              src={foto.url}
              alt={foto.alt}
              fill
              priority
              sizes="(min-width: 48rem) 60vw, 100vw"
            />
          ) : (
            <Silueta className="hero-silueta" />
          )}
        </div>
      </section>

      <div className="contenedor">
        <BuscadorPortada
          marcas={[...new Set(stock.map(({ marca }) => marca))].sort()}
          carrocerias={carroceriaOptions.filter(({ value }) =>
            carrocerias.some(({ valor }) => valor === value),
          )}
        />
      </div>

      {carrocerias.length > 0 && (
        <section className="contenedor seccion" aria-labelledby="carrocerias">
          <h2 id="carrocerias">Elige por carrocería</h2>
          <ul className="carrocerias">
            {carrocerias.map(({ valor, total, muestra }) => (
              <li key={valor}>
                <Link href={`/vehiculos?carroceria=${valor}`}>
                  {esMedia(muestra.fotoPrincipal) && muestra.fotoPrincipal.url && (
                    <Image
                      src={muestra.fotoPrincipal.url}
                      alt=""
                      fill
                      sizes="(min-width: 48rem) 66vw, 100vw"
                    />
                  )}
                  <h3>{etiqueta(carroceriaOptions, valor)}</h3>
                  <p>{total === 1 ? '1 coche' : `${total} coches`}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {siguientes.length > 0 && (
        <section className="contenedor seccion seccion--seguida" aria-labelledby="stock">
          <div className="seccion-cabecera">
            <h2 id="stock">Vehículos en stock</h2>
            <Link href="/vehiculos">Ver los {stock.length} ›</Link>
          </div>
          <ul className="rejilla-vehiculos">
            {siguientes.map((vehiculo) => (
              <li key={vehiculo.id}>
                <TarjetaVehiculo vehiculo={vehiculo} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        className={stock.length > 0 ? 'contenedor seccion seccion--seguida' : 'contenedor seccion'}
        aria-labelledby="servicios"
      >
        <h2 id="servicios">Te acompañamos en la compra</h2>
        <dl className="servicios">
          {servicios.map(({ titulo, texto }) => (
            <div key={titulo}>
              <dt>{titulo}</dt>
              <dd>{texto}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="carta" aria-labelledby="carta">
        <div className="contenedor carta-columnas">
          <div className="carta-texto">
            <h2 id="carta">¿No encuentras el coche que buscas?</h2>
            <p>Dinos qué vehículo quieres. Nosotros nos encargamos de encontrarlo.</p>
            <Link className="boton" href="/vehiculo-a-la-carta">
              Pedir a la carta
            </Link>
          </div>
          {fotoCarta?.url && (
            <div className="carta-foto">
              <Image
                src={fotoCarta.url}
                alt={fotoCarta.alt}
                fill
                sizes="(min-width: 48rem) 35rem, 100vw"
              />
            </div>
          )}
        </div>
      </section>
    </>
  )
}
