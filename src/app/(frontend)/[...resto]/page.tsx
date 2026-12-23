import { notFound } from 'next/navigation'

/** Lleva cualquier ruta desconocida al 404 del sitio, con su cabecera y su pie. */
export default function RutaDesconocida() {
  notFound()
}
