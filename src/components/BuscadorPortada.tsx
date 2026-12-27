import Form from 'next/form'
import React from 'react'

import type { Opcion } from '@/fields/options'
import { formatearPrecio } from '@/lib/formato'

const PRECIOS = [25_000, 50_000, 80_000, 120_000]

type Props = { marcas: string[]; carrocerias: Opcion[] }

/** Acceso rápido al catálogo: los campos se llaman como los filtros de `/vehiculos`. */
export function BuscadorPortada({ marcas, carrocerias }: Props) {
  return (
    <Form action="/vehiculos" className="buscador">
      <label className="campo">
        <span>Marca</span>
        <select name="marca">
          <option value="">Todas</option>
          {marcas.map((marca) => (
            <option key={marca}>{marca}</option>
          ))}
        </select>
      </label>
      <label className="campo">
        <span>Carrocería</span>
        <select name="carroceria">
          <option value="">Todas</option>
          {carrocerias.map(({ label, value }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className="campo">
        <span>Precio máximo</span>
        <select name="precioMax">
          <option value="">Sin límite</option>
          {PRECIOS.map((precio) => (
            <option key={precio} value={precio}>
              {formatearPrecio(precio)}
            </option>
          ))}
        </select>
      </label>
      <button className="boton" type="submit">
        Buscar vehículos
      </button>
    </Form>
  )
}
