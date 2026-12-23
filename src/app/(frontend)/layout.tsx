import React from 'react'
import './styles.css'

export const metadata = {
  title: 'PLATINUMDIDACCARS · Calidad y Lujo',
  description:
    'Vehículos de ocasión seleccionados, premium y deportivos, con la máxima garantía.',
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
