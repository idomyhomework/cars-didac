'use client'

import Image from 'next/image'
import React, { useRef, useState } from 'react'

export type Foto = {
  id: number
  alt: string
  /** Variante para la página. */
  src: string
  miniatura: string
  /** Original, para examinar los detalles a pantalla completa. */
  ampliada: string
}

/** Galería de la Ficha: foto grande con miniaturas, ampliable a pantalla completa. */
export function GaleriaFotos({ fotos }: { fotos: Foto[] }) {
  const [indice, setIndice] = useState(0)
  const [ampliada, setAmpliada] = useState(false)
  const visor = useRef<HTMLDialogElement>(null)

  const foto = fotos[indice]
  if (!foto) return null

  const hayVarias = fotos.length > 1
  const mover = (paso: number) => setIndice((i) => (i + paso + fotos.length) % fotos.length)

  return (
    <div className="galeria">
      <button
        type="button"
        className="galeria-principal"
        aria-label={`Ampliar foto: ${foto.alt}`}
        onClick={() => {
          setAmpliada(true)
          visor.current?.showModal()
        }}
      >
        <Image src={foto.src} alt="" fill priority sizes="(min-width: 64rem) 60vw, 100vw" />
        <span className="galeria-ampliar" aria-hidden="true">
          Ampliar
        </span>
      </button>

      {hayVarias && (
        <ul className="galeria-miniaturas" aria-label="Fotos del vehículo">
          {fotos.map(({ id, miniatura }, i) => (
            <li key={id}>
              <button
                type="button"
                aria-label={`Ver foto ${i + 1} de ${fotos.length}`}
                aria-current={i === indice ? 'true' : undefined}
                onClick={() => setIndice(i)}
              >
                <Image src={miniatura} alt="" fill sizes="7rem" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={visor}
        className="visor"
        aria-label="Fotos ampliadas"
        onClose={() => setAmpliada(false)}
        onKeyDown={(e) => {
          if (!hayVarias) return
          if (e.key === 'ArrowLeft') mover(-1)
          if (e.key === 'ArrowRight') mover(1)
        }}
      >
        <div className="visor-foto">
          {ampliada && (
            <Image key={foto.id} src={foto.ampliada} alt={foto.alt} fill sizes="100vw" />
          )}
        </div>
        <div className="visor-controles">
          {hayVarias && (
            <>
              <button type="button" onClick={() => mover(-1)}>
                Anterior
              </button>
              <span role="status">
                <span className="solo-lector">Foto </span>
                {indice + 1} de {fotos.length}
              </span>
              <button type="button" onClick={() => mover(1)}>
                Siguiente
              </button>
            </>
          )}
          <button type="button" className="visor-cerrar" onClick={() => visor.current?.close()}>
            Cerrar
          </button>
        </div>
      </dialog>
    </div>
  )
}
