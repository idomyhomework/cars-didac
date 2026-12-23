import type { Field } from 'payload'

/** Convierte un texto en un slug apto para URL (sin tildes ni símbolos). */
export const slugify = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // quita diacríticos
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/**
 * Campo `slug` reutilizable. Se autogenera a partir de los campos indicados
 * en `sourceFields` cuando está vacío, pero el usuario puede editarlo.
 * Es único e indexado para servir de URL propia de la ficha.
 */
export const slugField = (sourceFields: string[]): Field => ({
  name: 'slug',
  type: 'text',
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'URL propia de la ficha. Se genera sola; edítala solo si es necesario.',
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.length > 0) return slugify(value)
        const source = sourceFields
          .map((field) => (data?.[field] != null ? String(data[field]) : ''))
          .filter(Boolean)
          .join(' ')
        return source ? slugify(source) : value
      },
    ],
  },
})
