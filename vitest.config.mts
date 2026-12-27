import { fileURLToPath } from 'url'

import { defineConfig } from 'vitest/config'

import { TEST_DATABASE_URL, TEST_MEDIA_DIR } from './tests/testDatabase'

const ruta = (relativa: string) => fileURLToPath(new URL(relativa, import.meta.url))

export default defineConfig({
  // Los mismos alias y JSX que Next, para poder probar también las páginas.
  resolve: {
    alias: { '@payload-config': ruta('./src/payload.config.ts'), '@': ruta('./src') },
  },
  esbuild: { jsx: 'automatic' },
  test: {
    environment: 'node',
    include: ['tests/**/*.spec.ts'],
    globalSetup: ['./tests/globalSetup.ts'],
    // Payload lee estas variables al importar su config: nunca las de .env.
    env: {
      DATABASE_URL: TEST_DATABASE_URL,
      PAYLOAD_SECRET: 'secreto-solo-para-tests',
      MEDIA_DIR: TEST_MEDIA_DIR,
    },
    // Las suites de integración comparten una base: sin paralelismo entre ficheros.
    fileParallelism: false,
    hookTimeout: 60_000,
    testTimeout: 30_000,
  },
})
