import { rm } from 'fs/promises'

import pg from 'pg'

import { maintenanceUrl, TEST_DATABASE_URL, TEST_MEDIA_DIR, testDatabaseName } from './testDatabase'

/**
 * Recrea la base de test desde cero antes de la suite y la borra al acabar.
 * Si una ejecución se interrumpe y la teardown no llega a correr, la siguiente
 * ejecución borra los restos al empezar. El esquema lo crea Payload (push de
 * desarrollo) al arrancar getPayload en cada suite.
 */
async function onMaintenanceDb(run: (client: pg.Client, dbName: string) => Promise<void>) {
  const dbName = testDatabaseName(TEST_DATABASE_URL)
  const client = new pg.Client({ connectionString: maintenanceUrl(TEST_DATABASE_URL) })
  await client.connect()
  try {
    await run(client, client.escapeIdentifier(dbName))
  } finally {
    await client.end()
  }
}

const dropTestDatabase = () =>
  onMaintenanceDb(async (client, db) => {
    await client.query(`DROP DATABASE IF EXISTS ${db} WITH (FORCE)`)
  })

const createTestDatabase = () =>
  onMaintenanceDb(async (client, db) => {
    await client.query(`CREATE DATABASE ${db}`)
  })

const removeTestMedia = () => rm(TEST_MEDIA_DIR, { recursive: true, force: true })

export async function setup(): Promise<() => Promise<void>> {
  await dropTestDatabase()
  await removeTestMedia()
  await createTestDatabase()
  return async () => {
    await dropTestDatabase()
    await removeTestMedia()
  }
}
