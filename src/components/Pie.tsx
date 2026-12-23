import Link from 'next/link'
import React from 'react'

import type { Configuracion } from '@/payload-types'

import { EnlaceTelefono } from './EnlaceTelefono'
import { EnlaceWhatsApp } from './EnlaceWhatsApp'
import { Logo } from './Logo'
import { secciones } from './secciones'

export function Pie({ configuracion }: { configuracion: Configuracion }) {
  const { telefono, whatsapp, email, direccion, horarios, googlePlaceUrl } = configuracion
  const redes = [
    { label: 'Instagram', href: configuracion.instagram },
    { label: 'Facebook', href: configuracion.facebook },
    { label: 'YouTube', href: configuracion.youtube },
  ].filter((red): red is { label: string; href: string } => Boolean(red.href))

  return (
    <footer className="pie">
      <div className="contenedor pie-columnas">
        <div>
          <Logo />
          {redes.length > 0 && (
            <ul className="pie-redes" aria-label="Redes sociales">
              {redes.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-label="Pie de página">
          <ul className="pie-nav">
            {secciones.map(({ href, label }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <address className="pie-contacto">
          <EnlaceTelefono telefono={telefono} />
          <EnlaceWhatsApp whatsapp={whatsapp} />
          {email && <a href={`mailto:${email}`}>{email}</a>}
          {direccion &&
            (googlePlaceUrl ? (
              <a href={googlePlaceUrl} target="_blank" rel="noopener noreferrer">
                {direccion}
              </a>
            ) : (
              <span>{direccion}</span>
            ))}
          {horarios && <span className="pie-horarios">{horarios}</span>}
        </address>
      </div>
    </footer>
  )
}
