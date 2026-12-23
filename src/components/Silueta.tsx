import React from 'react'

/** Perfil de coche del logotipo, a una sola línea. Decorativo. */
export function Silueta({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 74" fill="none" aria-hidden="true">
      <path
        d="M4 66C30 50 66 43 112 39C146 18 184 7 226 7C270 7 304 20 332 38C358 41 382 49 396 64C378 54 354 49 326 48C296 30 264 18 226 18C186 18 152 29 120 48C76 50 38 55 4 66Z"
        fill="currentColor"
      />
    </svg>
  )
}
