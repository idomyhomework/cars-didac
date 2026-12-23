import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import type { Vehiculo } from '@/payload-types'

const precio = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
  useGrouping: true,
})
const numero = new Intl.NumberFormat('es-ES', { useGrouping: true })

/** Tarjeta de un Vehículo del Stock. Requiere `fotoPrincipal` poblada (depth 1). */
export function TarjetaVehiculo({ vehiculo }: { vehiculo: Vehiculo }) {
  const foto = typeof vehiculo.fotoPrincipal === 'object' ? vehiculo.fotoPrincipal : null
  const src = foto?.sizes?.gallery?.url ?? foto?.url

  return (
    <article className="tarjeta">
      <div className="tarjeta-foto">
        {src && (
          <Image
            src={src}
            alt={foto?.alt ?? ''}
            fill
            sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 50vw, 100vw"
          />
        )}
        {vehiculo.estadoComercial === 'reservado' && (
          <span className="tarjeta-estado">Reservado</span>
        )}
      </div>
      <h3>
        <Link href={`/vehiculos/${vehiculo.slug}`}>{vehiculo.titulo}</Link>
      </h3>
      <p className="tarjeta-datos">
        <span>{vehiculo.anio}</span>
        <span>{numero.format(vehiculo.kilometros)} km</span>
        <strong>{precio.format(vehiculo.precio)}</strong>
      </p>
    </article>
  )
}
