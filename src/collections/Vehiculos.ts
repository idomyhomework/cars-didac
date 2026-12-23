import type { CollectionConfig } from 'payload'

import { isAdmin, isStaff } from '../access/roles'
import { publishedOrStaff } from '../access/published'
import { slugField } from '../fields/slug'
import {
  carroceriaOptions,
  combustibleOptions,
  distintivoOptions,
  traccionOptions,
  transmisionOptions,
} from '../fields/options'

/**
 * Un Vehículo del inventario. Dos ejes independientes (ver GLOSSARY.md):
 * - Visibilidad: borrador / publicado  → gestionada por drafts (_status).
 * - Estado comercial: disponible / reservado / vendido → campo estadoComercial.
 *
 * Un vehículo vendido conserva su ficha publicada (SEO) pero sale del Stock;
 * para ocultarlo del todo del Archivo de vendidos, se pasa a borrador.
 */
export const Vehiculos: CollectionConfig = {
  slug: 'vehiculos',
  labels: { singular: 'Vehículo', plural: 'Vehículos' },
  admin: {
    useAsTitle: 'titulo',
    defaultColumns: ['titulo', 'precio', 'estadoComercial', 'destacado', '_status'],
    group: 'Catálogo',
    listSearchableFields: ['titulo', 'marca', 'modelo', 'version'],
  },
  access: {
    read: publishedOrStaff,
    create: isStaff,
    update: isStaff,
    delete: isAdmin, // el comercial no borra (Q22)
  },
  versions: {
    drafts: {
      autosave: false,
    },
    maxPerDoc: 10,
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        // Título canónico de la ficha, usado como useAsTitle y para búsqueda.
        const partes = [data?.marca, data?.modelo, data?.version].filter(Boolean)
        if (partes.length) data.titulo = partes.join(' ')
        return data
      },
    ],
  },
  fields: [
    {
      name: 'titulo',
      type: 'text',
      admin: { readOnly: true, hidden: true },
    },
    // ----- Barra lateral: estado y publicación -----
    {
      name: 'estadoComercial',
      type: 'select',
      required: true,
      defaultValue: 'disponible',
      index: true,
      options: [
        { label: 'Disponible', value: 'disponible' },
        { label: 'Reservado', value: 'reservado' },
        { label: 'Vendido', value: 'vendido' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Vendido sale del Stock y pasa al Archivo; la ficha sigue visible.',
      },
    },
    {
      name: 'destacado',
      type: 'checkbox',
      defaultValue: false,
      index: true,
      admin: { position: 'sidebar', description: 'Mostrar en la portada.' },
    },
    {
      name: 'ordenDestacado',
      type: 'number',
      admin: {
        position: 'sidebar',
        description: 'Orden en la portada (menor aparece antes).',
        condition: (data) => Boolean(data?.destacado),
      },
    },
    slugField(['marca', 'modelo', 'version', 'anio']),
    // ----- Contenido principal en pestañas -----
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Identificación',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'marca', type: 'text', required: true, index: true },
                { name: 'modelo', type: 'text', required: true, index: true },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'version',
                  type: 'text',
                  label: 'Versión / acabado',
                  admin: { width: '50%' },
                },
                {
                  name: 'carroceria',
                  type: 'select',
                  required: true,
                  index: true,
                  options: carroceriaOptions,
                  admin: { width: '50%' },
                },
              ],
            },
          ],
        },
        {
          label: 'Ficha técnica',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'anio',
                  type: 'number',
                  label: 'Año',
                  required: true,
                  index: true,
                  min: 1950,
                  max: 2100,
                },
                {
                  name: 'kilometros',
                  type: 'number',
                  required: true,
                  index: true,
                  min: 0,
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'combustible',
                  type: 'select',
                  required: true,
                  index: true,
                  options: combustibleOptions,
                },
                {
                  name: 'transmision',
                  type: 'select',
                  required: true,
                  index: true,
                  options: transmisionOptions,
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'potenciaCV', type: 'number', label: 'Potencia (CV)', min: 0 },
                { name: 'cilindrada', type: 'number', label: 'Cilindrada (cc)', min: 0 },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'traccion', type: 'select', options: traccionOptions },
                {
                  name: 'distintivoAmbiental',
                  type: 'select',
                  label: 'Distintivo ambiental',
                  index: true,
                  options: distintivoOptions,
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'puertas', type: 'number', min: 0, max: 7 },
                { name: 'plazas', type: 'number', min: 1, max: 9 },
              ],
            },
          ],
        },
        {
          label: 'Comercial',
          fields: [
            {
              name: 'precio',
              type: 'number',
              required: true,
              index: true,
              min: 0,
              admin: { description: 'Precio de venta en euros.' },
            },
            {
              name: 'garantiaMeses',
              type: 'number',
              label: 'Garantía (meses)',
              min: 0,
            },
            {
              name: 'servicios',
              type: 'select',
              hasMany: true,
              label: 'Servicios asociados',
              options: [
                { label: 'Garantía', value: 'garantia' },
                { label: 'Financiación', value: 'financiacion' },
                { label: 'Transporte nacional', value: 'transporte' },
                { label: 'Cambio de titularidad', value: 'cambio_titularidad' },
              ],
            },
          ],
        },
        {
          label: 'Presentación',
          fields: [
            {
              name: 'descripcion',
              type: 'richText',
              label: 'Descripción comercial',
            },
            {
              name: 'equipamiento',
              type: 'array',
              label: 'Equipamiento y extras',
              labels: { singular: 'Elemento', plural: 'Elementos' },
              fields: [{ name: 'item', type: 'text', required: true }],
            },
            {
              name: 'fotoPrincipal',
              type: 'upload',
              relationTo: 'media',
              required: true,
              admin: { description: 'Foto destacada usada en el catálogo y al compartir.' },
            },
            {
              name: 'galeria',
              type: 'array',
              label: 'Galería',
              labels: { singular: 'Foto', plural: 'Fotos' },
              fields: [
                { name: 'imagen', type: 'upload', relationTo: 'media', required: true },
              ],
            },
          ],
        },
      ],
    },
  ],
}
