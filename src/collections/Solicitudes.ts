import type { CollectionConfig } from 'payload'

import { isAdmin, isStaff, isStaffField } from '../access/roles'
import {
  carroceriaOptions,
  combustibleOptions,
  traccionOptions,
  transmisionOptions,
} from '../fields/options'

const tipoOptions = [
  { label: 'Vehículo a la carta', value: 'a_la_carta' },
  { label: 'Consulta de vehículo', value: 'consulta_vehiculo' },
  { label: 'Contacto general', value: 'contacto' },
  { label: 'Financiación', value: 'financiacion' },
  { label: 'Valoración de vehículo', value: 'valoracion' },
]

/**
 * Solicitud: toda petición de contacto que deja un visitante (ver GLOSSARY.md).
 * Modelo único con discriminador `tipo` (Q4). Datos personales privados: sin
 * lectura pública (RGPD). La creación pública pasa por un route handler del
 * servidor que valida antispam y usa overrideAccess.
 */
export const Solicitudes: CollectionConfig = {
  slug: 'solicitudes',
  labels: { singular: 'Solicitud', plural: 'Solicitudes' },
  admin: {
    useAsTitle: 'titulo',
    defaultColumns: ['titulo', 'tipo', 'estado', 'createdAt'],
    group: 'Captación',
    listSearchableFields: ['titulo', 'nombre', 'email', 'telefono'],
  },
  access: {
    read: isStaff, // privado: nunca público
    create: isStaff, // el formulario público crea vía servidor con overrideAccess
    update: isStaff,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        const etiqueta =
          tipoOptions.find((o) => o.value === data?.tipo)?.label ?? 'Solicitud'
        data.titulo = data?.nombre ? `${etiqueta} · ${data.nombre}` : etiqueta
        if (data?.consentimiento && !data?.consentimientoFecha) {
          data.consentimientoFecha = new Date().toISOString()
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'titulo', type: 'text', admin: { readOnly: true, hidden: true } },
    // ----- Barra lateral: clasificación y seguimiento -----
    {
      name: 'tipo',
      type: 'select',
      required: true,
      options: tipoOptions,
      admin: { position: 'sidebar' },
    },
    {
      name: 'estado',
      type: 'select',
      required: true,
      defaultValue: 'nueva',
      options: [
        { label: 'Nueva', value: 'nueva' },
        { label: 'Contactada', value: 'contactada' },
        { label: 'En búsqueda (a la carta)', value: 'en_busqueda' },
        { label: 'Propuesta enviada (a la carta)', value: 'propuesta_enviada' },
        { label: 'Cerrada · ganada', value: 'cerrada_ganada' },
        { label: 'Cerrada · perdida', value: 'cerrada_perdida' },
      ],
      admin: {
        position: 'sidebar',
        description: 'En búsqueda y Propuesta enviada solo aplican a «a la carta».',
      },
    },
    {
      name: 'vehiculo',
      type: 'relationship',
      relationTo: 'vehiculos',
      admin: {
        position: 'sidebar',
        description: 'Vehículo relacionado (consultas y financiación).',
        condition: (data) =>
          ['consulta_vehiculo', 'financiacion'].includes(data?.tipo),
      },
    },
    // ----- Datos del cliente (obligatorios) -----
    {
      type: 'collapsible',
      label: 'Datos del cliente',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'nombre', type: 'text', label: 'Nombre y apellidos', required: true },
            { name: 'telefono', type: 'text', required: true },
          ],
        },
        { name: 'email', type: 'email', required: true },
        {
          name: 'consentimiento',
          type: 'checkbox',
          required: true,
          label: 'Acepta la política de privacidad',
        },
        {
          name: 'consentimientoFecha',
          type: 'date',
          admin: { readOnly: true, description: 'Momento del consentimiento.' },
        },
      ],
    },
    {
      name: 'mensaje',
      type: 'textarea',
      label: 'Mensaje / referencia',
      admin: { description: 'Texto libre del cliente (preferencias, enlace de referencia…).' },
    },
    // ----- Detalle «Vehículo a la carta» -----
    {
      type: 'collapsible',
      label: 'Detalle «a la carta»',
      admin: { condition: (data) => data?.tipo === 'a_la_carta' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'ac_marca', type: 'text', label: 'Marca' },
            { name: 'ac_modelo', type: 'text', label: 'Modelo' },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'ac_version', type: 'text', label: 'Versión / acabado' },
            { name: 'ac_carroceria', type: 'select', label: 'Carrocería', options: carroceriaOptions },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'ac_presupuestoMin', type: 'number', label: 'Presupuesto mín. (€)', min: 0 },
            { name: 'ac_presupuestoMax', type: 'number', label: 'Presupuesto máx. (€)', min: 0 },
          ],
        },
        {
          name: 'ac_contemplaGastos',
          type: 'checkbox',
          label: 'El presupuesto contempla gastos adicionales',
        },
        {
          type: 'row',
          fields: [
            { name: 'ac_anioMin', type: 'number', label: 'Año mínimo' },
            { name: 'ac_kmMax', type: 'number', label: 'Kilometraje máximo', min: 0 },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'ac_combustible', type: 'select', label: 'Combustible', options: combustibleOptions },
            { name: 'ac_transmision', type: 'select', label: 'Transmisión', options: transmisionOptions },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'ac_traccion', type: 'select', label: 'Tracción', options: traccionOptions },
            { name: 'ac_potencia', type: 'number', label: 'Potencia aproximada (CV)', min: 0 },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'ac_colorExterior', type: 'text', label: 'Color exterior' },
            { name: 'ac_colorInterior', type: 'text', label: 'Color interior' },
          ],
        },
        { name: 'ac_equipamiento', type: 'textarea', label: 'Equipamiento imprescindible / deseado' },
        { name: 'ac_referenciaUrl', type: 'text', label: 'Enlace de referencia' },
        { name: 'ac_referencia', type: 'upload', relationTo: 'media', label: 'Foto de referencia' },
      ],
    },
    // ----- Detalle «Valoración de vehículo» -----
    {
      type: 'collapsible',
      label: 'Detalle «valoración»',
      admin: { condition: (data) => data?.tipo === 'valoracion' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'val_marca', type: 'text', label: 'Marca' },
            { name: 'val_modelo', type: 'text', label: 'Modelo' },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'val_anio', type: 'number', label: 'Año' },
            { name: 'val_km', type: 'number', label: 'Kilómetros', min: 0 },
          ],
        },
        { name: 'val_estado', type: 'textarea', label: 'Estado del vehículo' },
        {
          name: 'val_fotos',
          type: 'array',
          label: 'Fotos',
          labels: { singular: 'Foto', plural: 'Fotos' },
          fields: [{ name: 'imagen', type: 'upload', relationTo: 'media', required: true }],
        },
      ],
    },
    // ----- Seguimiento interno -----
    {
      name: 'notasInternas',
      type: 'array',
      label: 'Notas internas',
      labels: { singular: 'Nota', plural: 'Notas' },
      access: {
        read: isStaffField,
        create: isStaffField,
        update: isStaffField,
      },
      fields: [{ name: 'nota', type: 'textarea', required: true }],
    },
  ],
}
