'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useRef, useState } from 'react'

import { secciones } from './secciones'

/** Navegación principal: en línea en escritorio, desplegable en móvil. */
export function Navegacion() {
  const pathname = usePathname()
  const [abierta, setAbierta] = useState(false)
  const boton = useRef<HTMLButtonElement>(null)

  const esActual = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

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
        className="nav-boton"
        aria-expanded={abierta}
        aria-controls="nav-lista"
        onClick={() => setAbierta((v) => !v)}
      >
        {abierta ? 'Cerrar' : 'Menú'}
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
