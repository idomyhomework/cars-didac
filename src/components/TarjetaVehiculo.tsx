import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import { combustibleOptions, estadoComercialOptions, etiqueta } from '@/fields/options'
import { formatearNumero, formatearPrecio } from '@/lib/formato'
import type { Vehiculo } from '@/payload-types'

/** Tarjeta de un Vehículo. Requiere `fotoPrincipal` poblada (depth 1). */
export function TarjetaVehiculo({
  vehiculo,
  prioritaria = false,
}: {
  vehiculo: Vehiculo
  /** Carga la foto cuanto antes: solo para la que se ve al abrir la página. */
  prioritaria?: boolean
}) {
  const { anio, combustible, estadoComercial, kilometros, marca, modelo, precio, slug, version } =
    vehiculo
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
            sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 50vw, 100vw"
          />
        )}
        {estadoComercial !== 'disponible' && (
          <span className="etiqueta tarjeta-estado">
            {etiqueta(estadoComercialOptions, estadoComercial)}
          </span>
        )}
      </div>
      <h3>
        <Link href={`/vehiculos/${slug}`}>
          {marca} {modelo}
        </Link>
      </h3>
      {version && <p className="tarjeta-version">{version}</p>}
      <p>
        {anio}, {formatearNumero(kilometros)} km,{' '}
        {etiqueta(combustibleOptions, combustible)?.toLowerCase()}
      </p>
      <strong>{formatearPrecio(precio)}</strong>
    </article>
  )
}
