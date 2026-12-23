import type { CollectionConfig } from 'payload'

import { isStaff } from '../access/roles'

/**
 * Imágenes del sitio (sobre todo fotografías de Vehículos).
 * Genera tamaños responsivos en WebP para carga rápida y una imagen OG
 * para compartir en WhatsApp y redes sociales.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Imagen', plural: 'Imágenes' },
  admin: { group: 'Catálogo' },
  access: {
    read: () => true, // las imágenes son públicas
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  upload: {
    // Los tests la apuntan a una carpeta temporal para no tocar las fotos de desarrollo.
    staticDir: process.env.MEDIA_DIR || 'media',
    mimeTypes: ['image/*'],
    focalPoint: true,
    formatOptions: {
      format: 'webp',
      options: { quality: 80 },
    },
    imageSizes: [
      { name: 'thumbnail', width: 320, height: 240, position: 'centre' },
      { name: 'card', width: 640, height: 480, position: 'centre' },
      { name: 'gallery', width: 1280, height: undefined },
      { name: 'og', width: 1200, height: 630, position: 'centre' },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: {
        description: 'Texto alternativo (accesibilidad y SEO). Ej.: «BMW X5 M negro, lateral».',
      },
    },
  ],
}
