import React from 'react'

export function IconoWhatsApp() {
  return (
    <svg className="icono" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.300-.9.900-.9 2.200s1 2.500 1.100 2.700c.1.200 1.900 2.900 4.600 4.100 1.700.7 2.400.8 3.200.7.500-.1 1.500-.6 1.800-1.200.2-.6.2-1.100.1-1.200 0-.2-.2-.2-.4-.3Z" />
    </svg>
  )
}

export function IconoTelefono() {
  return (
    <svg className="icono" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.600 10.800a15.100 15.100 0 0 0 6.600 6.600l2.200-2.200c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.600 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.300 0 .7-.2 1l-2.300 2.200Z" />
    </svg>
  )
}

const trazo = {
  className: 'icono',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  'aria-hidden': true,
} as const

export function IconoMenu() {
  return (
    <svg {...trazo}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

export function IconoCerrar() {
  return (
    <svg {...trazo}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function IconoSol() {
  return (
    <svg {...trazo}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400" />
    </svg>
  )
}

export function IconoLuna() {
  return (
    <svg className="icono" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.500 14.500A8.500 8.500 0 0 1 9.500 3.500a8.500 8.500 0 1 0 11 11Z" />
    </svg>
  )
}
