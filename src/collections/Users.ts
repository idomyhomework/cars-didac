import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminField } from '../access/roles'

/**
 * Usuarios del panel privado. Dos roles (Q22):
 * - admin: control total, gestión de usuarios y exportación de Solicitudes.
 * - comercial: Stock y Solicitudes, sin borrado ni exportación.
 */
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Usuario', plural: 'Usuarios' },
  auth: true,
  admin: {
    useAsTitle: 'nombre',
    defaultColumns: ['nombre', 'email', 'roles'],
    group: 'Configuración',
  },
  access: {
    // Solo los administradores gestionan la lista de usuarios.
    create: isAdmin,
    delete: isAdmin,
    update: isAdmin,
    read: isAdmin,
    // Cada usuario siempre puede leerse a sí mismo (lo resuelve Payload en /me).
    admin: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'nombre',
      type: 'text',
      required: true,
    },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      required: true,
      defaultValue: ['comercial'],
      options: [
        { label: 'Administrador', value: 'admin' },
        { label: 'Comercial', value: 'comercial' },
      ],
      access: {
        // Un comercial no puede escalar su propio rol.
        create: isAdminField,
        update: isAdminField,
      },
    },
  ],
}
