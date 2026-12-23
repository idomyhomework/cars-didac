import React from 'react'

import { buildWhatsAppLinkGenerico } from '@/lib/catalogo'

import { IconoWhatsApp } from './iconos'

type Props = { whatsapp: string | null | undefined; className?: string }

/** WhatsApp con mensaje genérico. No pinta nada si no hay número configurado. */
export function EnlaceWhatsApp({ whatsapp, className }: Props) {
  const href = buildWhatsAppLinkGenerico(whatsapp)
  if (!href) return null
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp (se abre en otra ventana)"
    >
      <IconoWhatsApp />
      <span>WhatsApp</span>
    </a>
  )
}
