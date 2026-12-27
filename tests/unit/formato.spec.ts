import { describe, expect, it } from 'vitest'

import { leerTelefono } from '../../src/lib/formato'

describe('leerTelefono', () => {
  it.each(['34631346036', '+34 631 346 036', '0034 631-346-036', '(34) 631.346.036', '631 346 036'])(
    'un número español se marca con prefijo y se lee por grupos: %s',
    (telefono) => {
      expect(leerTelefono(telefono)).toEqual({
        href: 'tel:+34631346036',
        texto: '+34 631 34 60 36',
      })
    },
  )

  it('un número extranjero conserva su prefijo y se muestra como está escrito', () => {
    expect(leerTelefono('+33 1 23 45 67 89')).toEqual({
      href: 'tel:+33123456789',
      texto: '+33 1 23 45 67 89',
    })
  })

  it.each([undefined, null, '', '   ', 'pendiente'])('sin número (%s) no hay teléfono', (telefono) => {
    expect(leerTelefono(telefono)).toBeNull()
  })
})
