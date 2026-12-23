import type { Access, FieldAccess } from 'payload'

/**
 * Roles de los usuarios del panel privado.
 * - admin: control total, incluidos usuarios y exportación de Solicitudes.
 * - comercial: gestiona Stock y Solicitudes, sin borrado ni exportación.
 */
export type Role = 'admin' | 'comercial'

type UserWithRoles = { roles?: Role[] } | null | undefined

export const userHasRole = (user: UserWithRoles, role: Role): boolean =>
  Boolean(user && Array.isArray(user.roles) && user.roles.includes(role))

/** Acceso de colección: solo administradores. */
export const isAdmin: Access = ({ req: { user } }) => userHasRole(user as UserWithRoles, 'admin')

/** Acceso de colección: cualquier usuario autenticado del panel (admin o comercial). */
export const isStaff: Access = ({ req: { user } }) => Boolean(user)

/** Acceso a nivel de campo: solo administradores. */
export const isAdminField: FieldAccess = ({ req: { user } }) =>
  userHasRole(user as UserWithRoles, 'admin')

/** Acceso a nivel de campo: cualquier usuario autenticado del panel. */
export const isStaffField: FieldAccess = ({ req: { user } }) => Boolean(user)
