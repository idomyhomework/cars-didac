import Link from 'next/link'
import React from 'react'

export default function NotFound() {
  return (
    <section className="contenedor seccion no-encontrada">
      <h1>Esta página no existe</h1>
      <p>Puede que el enlace haya cambiado o que la página aún no esté publicada.</p>
      <Link className="boton" href="/">
        Volver a Inicio
      </Link>
    </section>
  )
}
