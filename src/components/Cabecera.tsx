import React from 'react'

import type { Configuracion } from '@/payload-types'

import { BotonTema } from './BotonTema'
import { EnlaceTelefono } from './EnlaceTelefono'
import { Logo } from './Logo'
import { Navegacion } from './Navegacion'

export function Cabecera({ configuracion }: { configuracion: Configuracion }) {
  return (
    <header className="cabecera">
      <div className="contenedor cabecera-fila">
        <Logo />
        <Navegacion />
        <EnlaceTelefono telefono={configuracion.telefono} className="cabecera-telefono" />
        <BotonTema />
      </div>
    </header>
  )
}
