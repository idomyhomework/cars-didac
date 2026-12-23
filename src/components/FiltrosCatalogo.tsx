'use client'

import Form from 'next/form'
import Link from 'next/link'
import React, { useState } from 'react'

import {
  carroceriaOptions,
  combustibleOptions,
  distintivoOptions,
  type Opcion,
  traccionOptions,
  transmisionOptions,
} from '@/fields/options'
import { type FiltrosVehiculos, ordenOptions } from '@/lib/catalogo'

type Props = {
  filtros: FiltrosVehiculos
  /** Marca y modelo de cada Vehículo del Stock. */
  modelos: { marca: string; modelo: string }[]
}

const unicos = (valores: (string | undefined)[]) =>
  [...new Set(valores)].filter((valor) => valor !== undefined)

/** Búsqueda, orden y filtros del catálogo. Es un formulario GET: el estado vive en la URL. */
export function FiltrosCatalogo({ filtros, modelos }: Props) {
  const [marca, setMarca] = useState(filtros.marca ?? '')
  const [modelo, setModelo] = useState(filtros.modelo ?? '')

  // El valor de la URL se ofrece siempre, aunque ese Vehículo ya no esté en el Stock.
  const marcas = unicos([...modelos.map((m) => m.marca), filtros.marca])
  const modelosDeMarca = unicos([
    ...modelos.filter((m) => !marca || m.marca === marca).map((m) => m.modelo),
    modelo || undefined,
  ])

  const { q, orden, ...resto } = filtros
  const activos = Object.keys(resto).length

  return (
    <Form action="/vehiculos" className="filtros">
      <div className="filtros-principal" role="search">
        <label className="campo">
          <span>Buscar</span>
          <input
            type="search"
            name="q"
            defaultValue={q}
            maxLength={100}
            placeholder="BMW automático gasolina"
          />
        </label>
        <button className="boton" type="submit">
          Buscar
        </button>
        <label className="campo">
          <span>Ordenar por</span>
          <select
            name="orden"
            defaultValue={orden ?? ''}
            onChange={(e) => e.currentTarget.form?.requestSubmit()}
          >
            {ordenOptions.map(({ label, value }) => (
              <option key={value} value={value === 'recientes' ? '' : value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <details className="filtros-detalle">
        <summary>{activos > 0 ? `Filtros (${activos})` : 'Filtros'}</summary>
        <div className="filtros-rejilla">
          <label className="campo">
            <span>Marca</span>
            <select
              name="marca"
              value={marca}
              onChange={(e) => {
                setMarca(e.target.value)
                setModelo('')
              }}
            >
              <option value="">Cualquiera</option>
              {marcas.map((valor) => (
                <option key={valor}>{valor}</option>
              ))}
            </select>
          </label>
          <label className="campo">
            <span>Modelo</span>
            <select name="modelo" value={modelo} onChange={(e) => setModelo(e.target.value)}>
              <option value="">Cualquiera</option>
              {modelosDeMarca.map((valor) => (
                <option key={valor}>{valor}</option>
              ))}
            </select>
          </label>
          <CampoNumero label="Precio mínimo (€)" name="precioMin" valor={filtros.precioMin} />
          <CampoNumero label="Precio máximo (€)" name="precioMax" valor={filtros.precioMax} />
          <CampoNumero label="Año desde" name="anioMin" valor={filtros.anioMin} />
          <CampoNumero label="Año hasta" name="anioMax" valor={filtros.anioMax} />
          <CampoNumero label="Kilómetros máximos" name="kmMax" valor={filtros.kmMax} />
          <CampoNumero label="Potencia mínima (CV)" name="potenciaMin" valor={filtros.potenciaMin} />
          <CampoOpciones
            label="Combustible"
            name="combustible"
            opciones={combustibleOptions}
            valor={filtros.combustible}
          />
          <CampoOpciones
            label="Transmisión"
            name="transmision"
            opciones={transmisionOptions}
            valor={filtros.transmision}
          />
          <CampoOpciones
            label="Carrocería"
            name="carroceria"
            opciones={carroceriaOptions}
            valor={filtros.carroceria}
          />
          <CampoOpciones
            label="Tracción"
            name="traccion"
            opciones={traccionOptions}
            valor={filtros.traccion}
          />
          <CampoOpciones
            label="Distintivo ambiental"
            name="distintivo"
            opciones={distintivoOptions}
            valor={filtros.distintivo}
          />
        </div>
        <button className="boton" type="submit">
          Aplicar filtros
        </button>
      </details>

      {(activos > 0 || q) && (
        <Link className="filtros-quitar" href="/vehiculos">
          Quitar filtros y búsqueda
        </Link>
      )}
    </Form>
  )
}

type CampoProps<T> = { label: string; name: keyof FiltrosVehiculos; valor: T | undefined }

/** Texto y no `type="number"`: ese campo leería «30.000» como 30. */
function CampoNumero({ label, name, valor }: CampoProps<number>) {
  return (
    <label className="campo">
      <span>{label}</span>
      <input type="text" inputMode="numeric" name={name} defaultValue={valor} autoComplete="off" />
    </label>
  )
}

function CampoOpciones({
  label,
  name,
  valor,
  opciones,
}: CampoProps<string> & { opciones: Opcion[] }) {
  return (
    <label className="campo">
      <span>{label}</span>
      <select name={name} defaultValue={valor ?? ''}>
        <option value="">Cualquiera</option>
        {opciones.map((opcion) => (
          <option key={opcion.value} value={opcion.value}>
            {opcion.label}
          </option>
        ))}
      </select>
    </label>
  )
}
