import config from '@payload-config'
import { getPayload } from 'payload'

import { limpiarDemo, sembrarDemo } from './demo'

/** Uso: `pnpm seed:demo` y `pnpm seed:demo:clean`. Ver docs/seed-demo.md. */
if (process.env.NODE_ENV === 'production' && process.env.ALLOW_DEMO_SEED !== 'true') {
  console.error('Entorno de producción: define ALLOW_DEMO_SEED=true si de verdad es una demo.')
  process.exit(1)
}

const limpiar = process.argv.includes('limpiar')
const payload = await getPayload({ config })
await (limpiar ? limpiarDemo(payload) : sembrarDemo(payload))
console.log(limpiar ? 'Datos de demostración borrados.' : 'Datos de demostración listos.')
await payload.destroy()
process.exit(0)
