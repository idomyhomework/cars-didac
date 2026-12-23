/** URL absoluta de una ruta del sitio, para enlaces que se abren fuera de él. */
export const urlAbsoluta = (ruta: string): string => {
  const base = process.env.NEXT_PUBLIC_SERVER_URL
  if (!base) throw new Error('Falta NEXT_PUBLIC_SERVER_URL: la URL pública del sitio.')
  return new URL(ruta, base).href
}
