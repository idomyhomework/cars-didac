import { defineConfig } from 'vitest/config'

import { TEST_DATABASE_URL, TEST_MEDIA_DIR } from './tests/testDatabase'

export default defineConfig({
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
