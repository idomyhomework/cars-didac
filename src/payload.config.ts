import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { es } from '@payloadcms/translations/languages/es'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Vehiculos } from './collections/Vehiculos'
import { Solicitudes } from './collections/Solicitudes'
import { Configuracion } from './globals/Configuracion'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '· PLATINUMDIDACCARS',
    },
  },
  collections: [Vehiculos, Solicitudes, Media, Users],
  globals: [Configuracion],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  i18n: {
    supportedLanguages: { es },
    fallbackLanguage: 'es',
  },
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    migrationDir: path.resolve(dirname, 'migrations'),
    // Los tests usan las migraciones, como producción: así fallan si falta alguna.
    push: process.env.NODE_ENV !== 'test',
  }),
  sharp,
  plugins: [
    // En Vercel el disco no es persistente. Sin token (local, VPS) las fotos van a MEDIA_DIR.
    vercelBlobStorage({
      token: process.env.BLOB_READ_WRITE_TOKEN,
      collections: { media: true },
      // Vercel limita el tamaño de cada petición: las fotos suben directas desde el navegador.
      clientUploads: true,
      // Mismo esquema con y sin token: las migraciones valen para todos los entornos.
      alwaysInsertFields: true,
    }),
    seoPlugin({
      collections: ['vehiculos'],
      uploadsCollection: 'media',
      tabbedUI: true,
      generateTitle: ({ doc }) =>
        doc?.titulo ? `${doc.titulo} · PLATINUMDIDACCARS` : 'PLATINUMDIDACCARS',
      generateDescription: ({ doc }) =>
        doc?.titulo
          ? `${doc.titulo} en venta. Vehículo de ocasión seleccionado con garantía en PLATINUMDIDACCARS.`
          : '',
    }),
  ],
})
