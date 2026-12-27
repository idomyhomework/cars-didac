import type { GlobalConfig } from 'payload'

import { isStaff } from '../access/roles'

/** Estos enlaces se publican tal cual en el pie: solo se admiten direcciones web completas. */
const validarEnlace = (value: string | null | undefined) =>
  !value ||
  (/^https?:\/\//i.test(value) && URL.canParse(value)) ||
  'Escribe la dirección completa, por ejemplo: https://www.instagram.com/tu-cuenta'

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
              validate: validarEnlace,
            },
          ],
        },
        {
          label: 'Redes sociales',
          fields: [
            { name: 'instagram', type: 'text', validate: validarEnlace },
            { name: 'facebook', type: 'text', validate: validarEnlace },
            { name: 'youtube', type: 'text', validate: validarEnlace },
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
              admin: { description: 
                  'Vehículo de la imagen de portada. Si se vende o pasa a borrador, se muestra el primer Destacado.' },
            },
            {
              name: 'cartaFoto',
              type: 'upload',
              relationTo: 'media',
              label: 'Foto de «Vehículo a la carta»',
              admin: {
                description:
                  'Acompaña a «¿No encuentras el coche que buscas?». Mejor horizontal y de 1600 px de ancho o más. Sin foto, se usa la del vehículo principal.',
              },
            },
          ],
        },
      ],
    },
  ],
}
