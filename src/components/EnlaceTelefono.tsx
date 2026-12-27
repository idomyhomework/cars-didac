import React from 'react'

import { leerTelefono } from '@/lib/formato'

import { IconoTelefono } from './iconos'

type Props = { telefono: string | null | undefined; className?: string }

/** Llamada directa. No pinta nada si no hay teléfono configurado. */
export function EnlaceTelefono({ telefono, className }: Props) {
  const enlace = leerTelefono(telefono)
  if (!enlace) return null
  return (
    <a className={className} href={enlace.href} aria-label={`Llamar al ${enlace.texto}`}>
      <IconoTelefono />
      <span>{enlace.texto}</span>
    </a>
  )
}
