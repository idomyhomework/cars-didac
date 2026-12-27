'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useRef, useState } from 'react'

import { IconoCerrar, IconoMenu } from './iconos'
import { secciones } from './secciones'

/** Navegación principal: en línea en escritorio, desplegable en móvil. */
export function Navegacion() {
  const pathname = usePathname()
  const [abierta, setAbierta] = useState(false)
  const boton = useRef<HTMLButtonElement>(null)

  const esActual = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <nav
      className="nav"
      aria-label="Principal"
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !abierta) return
        setAbierta(false)
        boton.current?.focus()
      }}
    >
      <button
        ref={boton}
        type="button"
        className="boton-icono nav-boton"
        aria-label="Menú"
        aria-expanded={abierta}
        aria-controls="nav-lista"
        onClick={() => setAbierta((v) => !v)}
      >
        {abierta ? <IconoCerrar /> : <IconoMenu />}
      </button>
      <ul id="nav-lista" className={abierta ? 'nav-lista nav-lista--abierta' : 'nav-lista'}>
        {secciones.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={esActual(href) ? 'page' : undefined}
              onClick={() => setAbierta(false)}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
