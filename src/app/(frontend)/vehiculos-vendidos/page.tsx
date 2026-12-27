import config from '@payload-config'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import { TarjetaVehiculo } from '@/components/TarjetaVehiculo'
import { buildVehiculosWhere, ordenarVehiculos } from '@/lib/catalogo'

export const metadata: Metadata = {
  title: 'Vehículos vendidos · PLATINUMDIDACCARS',
  description: 'Algunos de los vehículos que ya hemos vendido y entregado a sus nuevos dueños.',
}

async function getVendidos() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'vehiculos',
    where: buildVehiculosWhere({}, { archivoDeVendidos: true }),
    sort: ordenarVehiculos(),
    depth: 1,
    pagination: false,
  })
  return docs
}

export default async function VendidosPage() {
  const vendidos = await getVendidos()

  return (
    <section className="contenedor seccion catalogo">
      <h1>Vehículos vendidos</h1>
      <p className="catalogo-intro">
        {vendidos.length > 0
          ? 'Estos vehículos ya tienen dueño y no están a la venta.'
          : 'Todavía no hay vehículos en este archivo.'}{' '}
        <Link href="/vehiculos">Ver los vehículos en venta</Link>
      </p>
      {vendidos.length > 0 && (
        <>
          <h2 className="solo-lector">Archivo de vendidos</h2>
          <ul className="rejilla-vehiculos">
            {vendidos.map((vehiculo, i) => (
              <li key={vehiculo.id}>
                <TarjetaVehiculo vehiculo={vehiculo} prioritaria={i === 0} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
