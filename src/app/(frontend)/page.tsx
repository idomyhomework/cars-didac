import config from '@payload-config'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import { Silueta } from '@/components/Silueta'
import { TarjetaVehiculo } from '@/components/TarjetaVehiculo'
import { destacadosWhere, stockCondiciones } from '@/lib/catalogo'
import { getConfiguracion } from '@/lib/configuracion'

async function getDestacados() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'vehiculos',
    where: destacadosWhere(),
    sort: ['ordenDestacado', '-createdAt'],
    depth: 1,
    pagination: false,
  })
  return docs
}

/** El vehículo principal puede haberse vendido o pasado a borrador después de elegirlo. */
async function getVehiculoPrincipal() {
  const { heroVehiculo } = await getConfiguracion()
  if (!heroVehiculo) return null
  const id = typeof heroVehiculo === 'object' ? heroVehiculo.id : heroVehiculo

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'vehiculos',
    where: { and: [...stockCondiciones(), { id: { equals: id } }] },
    depth: 1,
    limit: 1,
  })
  return docs[0] ?? null
}

export default async function HomePage() {
  const [configuracion, destacados, elegido] = await Promise.all([
    getConfiguracion(),
    getDestacados(),
    getVehiculoPrincipal(),
  ])
  const principal = elegido ?? destacados[0]
  const foto = typeof principal?.fotoPrincipal === 'object' ? principal.fotoPrincipal : null

  const ventajas = [
    {
      titulo: 'Garantía',
      texto: 'Te explicamos con claridad la garantía que incluye cada vehículo.',
    },
    {
      titulo: 'Atención personalizada',
      texto: 'Te atendemos por teléfono, por WhatsApp o en persona, como prefieras.',
    },
    {
      titulo: 'Ubicación',
      texto: configuracion.direccion
        ? `Ven a ver tu próximo vehículo en ${configuracion.direccion}.`
        : 'Ven a ver tu próximo vehículo antes de decidirte.',
    },
    {
      titulo: 'Experiencia',
      texto: 'Conocemos el mercado premium y seleccionamos cada vehículo antes de ponerla a la venta.',
    },
  ]

  return (
    <>
      <section className="hero">
        <div className="hero-imagen">
          {foto?.url ? (
            <Image src={foto.url} alt={foto.alt} fill priority sizes="100vw" />
          ) : (
            <Silueta className="hero-silueta" />
          )}
        </div>
        <div className="contenedor hero-texto">
          <h1>{configuracion.heroTitular || 'Encuentra tu próximo vehículo'}</h1>
          <p>
            {configuracion.heroSubtitulo ||
              'Vehículos de ocasión seleccionados, con la máxima garantía.'}
          </p>
          <Link className="boton" href="/vehiculos">
            Ver vehículos
          </Link>
          {principal && foto && (
            <Link className="hero-ficha" href={`/vehiculos/${principal.slug}`}>
              En la imagen: {principal.titulo}
            </Link>
          )}
        </div>
      </section>

      {destacados.length > 0 && (
        <section className="contenedor seccion" aria-labelledby="destacados">
          <div className="seccion-cabecera">
            <h2 id="destacados">Vehículos destacados</h2>
            <Link href="/vehiculos">Ver todo el stock</Link>
          </div>
          <ul className="rejilla-vehiculos">
            {destacados.map((vehiculo) => (
              <li key={vehiculo.id}>
                <TarjetaVehiculo vehiculo={vehiculo} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="carta" aria-labelledby="carta">
        <Silueta className="carta-silueta" />
        <div className="contenedor carta-texto">
          <h2 id="carta">¿No encuentras el coche que buscas?</h2>
          <p>Dinos qué vehículo quieres. Nosotros nos encargamos de encontrarlo.</p>
          <Link className="boton" href="/vehiculo-a-la-carta">
            Pedir un vehículo a la carta
          </Link>
        </div>
      </section>

      <section className="contenedor seccion ventajas" aria-labelledby="ventajas">
        <div>
          <h2 id="ventajas">Comprar aquí es más sencillo</h2>
          <p>
            También te ayudamos con la financiación, el transporte y el cambio de titularidad.{' '}
            <Link href="/servicios">Ver servicios</Link>
          </p>
        </div>
        <dl>
          {ventajas.map(({ titulo, texto }) => (
            <div key={titulo}>
              <dt>{titulo}</dt>
              <dd>{texto}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
