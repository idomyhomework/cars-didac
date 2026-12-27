import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import React from 'react'

import { Cabecera } from '@/components/Cabecera'
import { EnlaceWhatsApp } from '@/components/EnlaceWhatsApp'
import { Pie } from '@/components/Pie'
import { getConfiguracion } from '@/lib/configuracion'

import './styles.css'

// Los cambios del panel deben verse al momento, sin volver a desplegar.
export const dynamic = 'force-dynamic'

const inter = Inter({ subsets: ['latin'], variable: '--fuente' })

// La web se abre siempre en claro; el nocturno, solo si el visitante lo eligió antes.
// Se aplica antes de pintar para que la página no parpadee.
const APLICAR_TEMA = `try{if(localStorage.getItem('tema')==='oscuro')document.documentElement.dataset.tema='oscuro'}catch{}`

export const metadata: Metadata = {
  title: 'PLATINUMDIDACCARS · Calidad y Lujo',
  description:
    'Vehículos de ocasión seleccionados, premium y deportivos, con la máxima garantía.',
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const configuracion = await getConfiguracion()

  return (
    <html lang="es" className={inter.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: APLICAR_TEMA }} />
        <a className="saltar" href="#contenido">
          Saltar al contenido
        </a>
        <Cabecera configuracion={configuracion} />
        <main id="contenido">{children}</main>
        <Pie configuracion={configuracion} />
        <EnlaceWhatsApp whatsapp={configuracion.whatsapp} className="boton whatsapp-flotante" />
      </body>
    </html>
  )
}
