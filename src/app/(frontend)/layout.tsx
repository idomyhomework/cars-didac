import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import React from 'react'

import { Cabecera } from '@/components/Cabecera'
import { EnlaceWhatsApp } from '@/components/EnlaceWhatsApp'
import { Pie } from '@/components/Pie'
import { getConfiguracion } from '@/lib/configuracion'

import './styles.css'

// Los cambios del panel deben verse al momento, sin volver a desplegar.
export const dynamic = 'force-dynamic'

const archivo = Archivo({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['wdth'],
  variable: '--fuente',
})

export const metadata: Metadata = {
  title: 'PLATINUMDIDACCARS · Calidad y Lujo',
  description:
    'Vehículos de ocasión seleccionados, premium y deportivos, con la máxima garantía.',
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const configuracion = await getConfiguracion()

  return (
    <html lang="es" className={archivo.variable}>
      <body>
        <a className="saltar" href="#contenido">
          Saltar al contenido
        </a>
        <Cabecera configuracion={configuracion} />
        <main id="contenido">{children}</main>
        <Pie configuracion={configuracion} />
        <EnlaceWhatsApp whatsapp={configuracion.whatsapp} className="whatsapp-flotante" />
      </body>
    </html>
  )
}
