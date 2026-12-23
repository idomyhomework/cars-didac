import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

/** Global Configuracion, leído una sola vez por petición aunque lo pidan varios componentes. */
export const getConfiguracion = cache(async () => {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'configuracion', depth: 0 })
})
