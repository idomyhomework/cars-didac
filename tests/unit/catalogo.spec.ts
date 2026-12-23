import { describe, expect, it } from 'vitest'

import { buildWhatsAppLinkGenerico, destacadosWhere } from '../../src/lib/catalogo'

describe('destacadosWhere', () => {
  it('pide solo Destacados publicados y del Stock (disponible o reservado)', () => {
    expect(destacadosWhere()).toEqual({
      and: [
        { _status: { equals: 'published' } },
        { estadoComercial: { in: ['disponible', 'reservado'] } },
        { destacado: { equals: true } },
      ],
    })
  })
})

describe('buildWhatsAppLinkGenerico', () => {
  it('abre wa.me con un mensaje precargado que no menciona ningún Vehículo', () => {
    const url = new URL(buildWhatsAppLinkGenerico('34631346036')!)

    expect(url.origin + url.pathname).toBe('https://wa.me/34631346036')
    expect(url.searchParams.get('text')).toBe(
      'Hola, me gustaría recibir información sobre vuestros vehículos.',
    )
  })

  it.each(['+34 631 346 036', '0034 631-346-036', '(34) 631.346.036'])(
    'acepta el número tal como se escribe en el panel: %s',
    (telefono) => {
      expect(buildWhatsAppLinkGenerico(telefono)).toMatch(/^https:\/\/wa\.me\/34631346036\?/)
    },
  )

  it('añade el prefijo de España a un móvil escrito sin él', () => {
    expect(buildWhatsAppLinkGenerico('631 346 036')).toMatch(/^https:\/\/wa\.me\/34631346036\?/)
  })

  it.each([undefined, null, '', '   ', 'pendiente'])('sin número (%s) no hay enlace', (telefono) => {
    expect(buildWhatsAppLinkGenerico(telefono)).toBeNull()
  })
})
