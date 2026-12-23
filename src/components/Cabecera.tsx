import React from 'react'

import type { Configuracion } from '@/payload-types'

import { EnlaceTelefono } from './EnlaceTelefono'
import { EnlaceWhatsApp } from './EnlaceWhatsApp'
import { Logo } from './Logo'
import { Navegacion } from './Navegacion'

export function Cabecera({ configuracion }: { configuracion: Configuracion }) {
  return (
    <header className="cabecera">
      <div className="contenedor cabecera-fila">
        <Logo />
        <Navegacion />
        <div className="cabecera-contacto">
          <EnlaceTelefono telefono={configuracion.telefono} className="contacto-directo" />
          <EnlaceWhatsApp whatsapp={configuracion.whatsapp} className="contacto-directo" />
        </div>
      </div>
    </header>
  )
}
