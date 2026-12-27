import Link from 'next/link'
import React from 'react'

import { Silueta } from './Silueta'

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="PLATINUMDIDACCARS, Calidad y Lujo. Ir a Inicio">
      <Silueta className="logo-silueta" />
      <span className="logo-nombre">
        PLATINUMDIDACCARS
      </span>
      <span className="logo-lema">Calidad y Lujo</span>
    </Link>
  )
}
