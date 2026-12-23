import type { GlobalConfig } from 'payload'

import { isStaff } from '../access/roles'

/**
 * Configuración del sitio: datos de contacto (cabecera, pie, botones) y
 * contenido editable de la portada. Permite a la empresa actualizar la web
 * sin tocar código.
 */
export const Configuracion: GlobalConfig = {
  slug: 'configuracion',
  label: 'Configuración del sitio',
  admin: { group: 'Configuración' },
  access: {
    read: () => true, // los datos de contacto se muestran en la web pública
    update: isStaff,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contacto',
          fields: [
            { name: 'telefono', type: 'text' },
            {
              name: 'whatsapp',
              type: 'text',
              admin: { description: 'Número en formato internacional, ej.: 34631346036.' },
            },
            { name: 'email', type: 'email' },
            { name: 'direccion', type: 'text' },
            { name: 'horarios', type: 'textarea' },
            {
              name: 'googlePlaceUrl',
              type: 'text',
              label: 'Enlace de Google (reseñas / ubicación)',
            },
          ],
        },
        {
          label: 'Redes sociales',
          fields: [
            { name: 'instagram', type: 'text' },
            { name: 'facebook', type: 'text' },
            { name: 'youtube', type: 'text' },
          ],
        },
        {
          label: 'Portada',
          fields: [
            { name: 'heroTitular', type: 'text', label: 'Titular principal' },
            { name: 'heroSubtitulo', type: 'text', label: 'Subtítulo' },
            {
              name: 'heroVehiculo',
              type: 'relationship',
              relationTo: 'vehiculos',
              label: 'Vehículo principal',
              admin: { description: 'Vehículo destacado en la imagen de portada.' },
            },
          ],
        },
      ],
    },
  ],
}
