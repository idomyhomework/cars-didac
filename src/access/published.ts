import type { Access } from 'payload'

/**
 * Lectura pública de Vehículos: el público solo ve fichas publicadas
 * (Visibilidad = publicado). Un Vehículo en borrador queda oculto.
 * El personal autenticado ve también los borradores.
 *
 * El Estado comercial (disponible/reservado/vendido) NO afecta a la
 * visibilidad: una ficha vendida sigue viva para SEO; el filtrado del
 * Stock frente al Archivo de vendidos se hace en las consultas, no aquí.
 */
export const publishedOrStaff: Access = ({ req: { user } }) => {
  if (user) return true
  return {
    _status: {
      equals: 'published',
    },
  }
}
