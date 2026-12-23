import os from 'os'
import path from 'path'

/**
 * Base de datos de test desechable. Vive en el mismo servidor Postgres local
 * que la de desarrollo, pero con otro nombre; se puede apuntar a otro servidor
 * con TEST_DATABASE_URL. Ver docs/test-database.md.
 */
export const TEST_DATABASE_URL =
  process.env.TEST_DATABASE_URL ?? 'postgres://platinum@127.0.0.1:5433/platinumdidaccars_test'

/**
 * Nombre de la base de test, validado: solo se aceptan nombres que terminan en
 * `_test`, para que el arnés nunca borre la base de desarrollo por error.
 */
export function testDatabaseName(url: string): string {
  const name = decodeURIComponent(new URL(url).pathname.slice(1))
  if (!/^[a-z0-9_]+_test$/.test(name)) {
    throw new Error(
      `TEST_DATABASE_URL debe apuntar a una base cuyo nombre termine en "_test" (recibido: "${name}").`,
    )
  }
  return name
}

/** Misma URL apuntando a la base de mantenimiento `postgres`, para crear/borrar la de test. */
export function maintenanceUrl(url: string): string {
  const u = new URL(url)
  u.pathname = '/postgres'
  return u.toString()
}

/** Carpeta temporal para las imágenes que suben los tests; nunca la `media/` de desarrollo. */
export const TEST_MEDIA_DIR = path.join(os.tmpdir(), 'platinumdidaccars-test-media')
