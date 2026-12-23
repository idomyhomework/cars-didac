import config from '@payload-config'
import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import React from 'react'

import { FiltrosCatalogo } from '@/components/FiltrosCatalogo'
import { TarjetaVehiculo } from '@/components/TarjetaVehiculo'
import {
  buildVehiculosWhere,
  type FiltrosVehiculos,
  leerFiltros,
  ordenarVehiculos,
} from '@/lib/catalogo'

export const metadata: Metadata = {
  title: 'Vehículos de ocasión · PLATINUMDIDACCARS',
  description: 'Consulta los vehículos disponibles y filtra por marca, precio, año y kilómetros.',
}

type Params = Record<string, string | string[] | undefined>

/** El formulario envía también los campos vacíos: se quitan para que la URL se pueda compartir. */
function redirigirSinVacios(params: Params) {
  const todos = Object.entries(params).flatMap(([clave, valor]) =>
    [valor ?? ''].flat().map((v) => [clave, v]),
  )
  const rellenos = todos.filter(([, valor]) => valor !== '')
  if (rellenos.length === todos.length) return
  const query = new URLSearchParams(rellenos).toString()
  redirect(query ? `/vehiculos?${query}` : '/vehiculos')
}

async function getVehiculos(filtros: FiltrosVehiculos) {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'vehiculos',
    where: buildVehiculosWhere(filtros),
    sort: ordenarVehiculos(filtros.orden),
    depth: 1,
    pagination: false,
  })
  return docs
}

/** Marcas y modelos que hay en el Stock, para no ofrecer opciones sin resultados. */
async function getModelos() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'vehiculos',
    where: buildVehiculosWhere({}),
    select: { marca: true, modelo: true },
    sort: ['marca', 'modelo'],
    depth: 0,
    pagination: false,
  })
  return docs.map(({ marca, modelo }) => ({ marca, modelo }))
}

export default async function CatalogoPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams
  redirigirSinVacios(params)

  const filtros = leerFiltros(params)
  const [vehiculos, modelos] = await Promise.all([getVehiculos(filtros), getModelos()])

  return (
    <section className="contenedor seccion catalogo">
      <h1>Vehículos</h1>
      {/* La clave reinicia los campos cuando cambia la URL (enlaces, botón Atrás). */}
      <FiltrosCatalogo key={JSON.stringify(filtros)} filtros={filtros} modelos={modelos} />
      <h2 className="catalogo-total">
        <span role="status">
          {vehiculos.length === 1 ? '1 vehículo' : `${vehiculos.length} vehículos`}
        </span>
      </h2>
      {vehiculos.length > 0 ? (
        <ul className="rejilla-vehiculos">
          {vehiculos.map((vehiculo, i) => (
            <li key={vehiculo.id}>
              <TarjetaVehiculo vehiculo={vehiculo} prioritaria={i === 0} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="catalogo-vacio">
          {modelos.length > 0 ? (
            <>
              <p>Ningún vehículo coincide con tu búsqueda. Prueba a quitar algún filtro.</p>
              <Link className="boton" href="/vehiculos">
                Ver todos los vehículos
              </Link>
            </>
          ) : (
            <p>Ahora mismo no tenemos vehículos publicados.</p>
          )}
          <p>
            ¿Buscas algo concreto?{' '}
            <Link href="/vehiculo-a-la-carta">Pide un vehículo a la carta</Link>
          </p>
        </div>
      )}
    </section>
  )
}
