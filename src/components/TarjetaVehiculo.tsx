import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import { estadoComercialOptions, etiqueta } from '@/fields/options'
import { formatearNumero, formatearPrecio } from '@/lib/formato'
import type { Vehiculo } from '@/payload-types'

/** Tarjeta de un Vehículo del Stock. Requiere `fotoPrincipal` poblada (depth 1). */
export function TarjetaVehiculo({
  vehiculo,
  prioritaria = false,
}: {
  vehiculo: Vehiculo
  /** Carga la foto cuanto antes: solo para la que se ve al abrir la página. */
  prioritaria?: boolean
}) {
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
            priority={prioritaria}
            sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 50vw, 100vw"
          />
        )}
        <span className={`tarjeta-estado tarjeta-estado--${vehiculo.estadoComercial}`}>
          {etiqueta(estadoComercialOptions, vehiculo.estadoComercial)}
        </span>
      </div>
      <h3>
        <Link href={`/vehiculos/${vehiculo.slug}`}>{vehiculo.titulo}</Link>
      </h3>
      <p className="tarjeta-datos">
        <span>{vehiculo.anio}</span>
        <span>{formatearNumero(vehiculo.kilometros)} km</span>
        <strong>{formatearPrecio(vehiculo.precio)}</strong>
      </p>
    </article>
  )
}
