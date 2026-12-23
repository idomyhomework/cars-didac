import React from 'react'

import { IconoTelefono } from './iconos'

type Props = { telefono: string | null | undefined; className?: string }

/** Llamada directa. No pinta nada si no hay teléfono configurado. */
export function EnlaceTelefono({ telefono, className }: Props) {
  const numero = (telefono ?? '').replace(/[^\d+]/g, '')
  if (!numero) return null
  return (
    <a
      className={className}
      href={`tel:${numero}`}
      aria-label={`Llamar al ${telefono}`}
    >
      <IconoTelefono />
      <span>{telefono}</span>
    </a>
  )
}
