import type { Operator, Where } from 'payload'

import {
  carroceriaOptions,
  combustibleOptions,
  distintivoOptions,
  type Opcion,
  traccionOptions,
  transmisionOptions,
} from '../fields/options'
import { slugify } from '../fields/slug'
import type { Vehiculo } from '../payload-types'

/**
 * Reglas del catálogo como funciones puras, sin acceso a red ni base de datos.
 * La Local API de Payload ignora el control de acceso por defecto, así que la
 * Visibilidad se filtra aquí de forma explícita.
 */

/** Estados comerciales del Stock. */
const ESTADOS_STOCK: Vehiculo['estadoComercial'][] = ['disponible', 'reservado']

/** Condiciones del Stock: publicado y con Estado comercial disponible o reservado. */
export const stockCondiciones = (): Where[] => [
  { _status: { equals: 'published' } },
  { estadoComercial: { in: ESTADOS_STOCK } },
]

/** Vehículos Destacados de la portada: siempre del Stock. */
export const destacadosWhere = (): Where => ({
  and: [...stockCondiciones(), { destacado: { equals: true } }],
})

/** Condiciones del Archivo de vendidos: publicado y vendido. */
const archivoDeVendidosCondiciones = (): Where[] => [
  { _status: { equals: 'published' } },
  { estadoComercial: { equals: 'vendido' } },
]

/** Filtros del catálogo. Las claves son también los parámetros de la URL de `/vehiculos`. */
export type FiltrosVehiculos = {
  /** Búsqueda libre. */
  q?: string
  marca?: string
  modelo?: string
  precioMin?: number
  precioMax?: number
  anioMin?: number
  anioMax?: number
  kmMax?: number
  potenciaMin?: number
  combustible?: string
  transmision?: string
  distintivo?: string
  carroceria?: string
  traccion?: string
  orden?: OrdenVehiculos
}

/** Campo y operador de Payload que corresponden a cada filtro. */
const CONDICIONES: Record<Exclude<keyof FiltrosVehiculos, 'q' | 'orden'>, [campo: string, operador: Operator]> = {
  marca: ['marca', 'equals'],
  modelo: ['modelo', 'equals'],
  precioMin: ['precio', 'greater_than_equal'],
  precioMax: ['precio', 'less_than_equal'],
  anioMin: ['anio', 'greater_than_equal'],
  anioMax: ['anio', 'less_than_equal'],
  kmMax: ['kilometros', 'less_than_equal'],
  potenciaMin: ['potenciaCV', 'greater_than_equal'],
  combustible: ['combustible', 'equals'],
  transmision: ['transmision', 'equals'],
  distintivo: ['distintivoAmbiental', 'equals'],
  carroceria: ['carroceria', 'equals'],
  traccion: ['traccion', 'equals'],
}

const clavesFiltro = Object.keys(CONDICIONES) as (keyof typeof CONDICIONES)[]

/** Características que un visitante puede escribir en la búsqueda libre. */
const CARACTERISTICAS: [campo: string, opciones: Opcion[]][] = [
  ['combustible', combustibleOptions],
  ['transmision', transmisionOptions],
  ['carroceria', carroceriaOptions],
  ['traccion', traccionOptions],
]

/** Iguala «Automática», «automático» y «automáticos». */
const raiz = (palabra: string) => slugify(palabra).replace(/[ao]s?$|s$/, '')

const valoresQueCoinciden = (opciones: Opcion[], palabra: string): string[] =>
  opciones.flatMap(({ label, value }) => {
    const nombres = [value, ...label.split(/[\s/()]+/)].filter(Boolean)
    return nombres.some((nombre) => raiz(nombre) === raiz(palabra)) ? [value] : []
  })

/**
 * Cada palabra debe aparecer en la marca, el modelo o la versión, o nombrar una
 * característica: así «BMW automático gasolina» no exige que la versión diga «gasolina».
 */
const busquedaCondiciones = (q = ''): Where[] =>
  q
    .split(/[\s,;]+/)
    .map((palabra) => palabra.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''))
    .filter(Boolean)
    .map((palabra) => ({
      or: [
        ...['marca', 'modelo', 'version'].map((campo) => ({ [campo]: { contains: palabra } })),
        ...CARACTERISTICAS.flatMap(([campo, opciones]) => {
          const valores = valoresQueCoinciden(opciones, palabra)
          return valores.length > 0 ? [{ [campo]: { in: valores } }] : []
        }),
      ],
    }))

/**
 * Traduce los filtros a un `where` de Payload, siempre sobre el Stock. El Archivo de
 * vendidos se pide aparte de los filtros para que la URL nunca pueda activarlo.
 */
export const buildVehiculosWhere = (
  filtros: FiltrosVehiculos,
  { archivoDeVendidos = false } = {},
): Where => ({
  and: [
    ...(archivoDeVendidos ? archivoDeVendidosCondiciones() : stockCondiciones()),
    ...clavesFiltro
      .filter((clave) => filtros[clave] !== undefined)
      .map((clave): Where => {
        const [campo, operador] = CONDICIONES[clave]
        return { [campo]: { [operador]: filtros[clave] } }
      }),
    ...busquedaCondiciones(filtros.q),
  ],
})

/** Ordenaciones del catálogo. La fecha de publicación es la de alta del Vehículo. */
const ORDENES = {
  recientes: { label: 'Últimas publicaciones', sort: [] },
  'precio-asc': { label: 'Precio: de menor a mayor', sort: ['precio'] },
  'precio-desc': { label: 'Precio: de mayor a menor', sort: ['-precio'] },
  'anio-desc': { label: 'Año: más nuevos primero', sort: ['-anio'] },
  'km-asc': { label: 'Kilómetros: de menos a más', sort: ['kilometros'] },
}

export type OrdenVehiculos = keyof typeof ORDENES

/** Traduce la ordenación elegida al `sort` de Payload; los empates, por fecha. */
export const ordenarVehiculos = (orden: OrdenVehiculos = 'recientes'): string[] => [
  ...ORDENES[orden].sort,
  '-createdAt',
]

export const ordenOptions = Object.entries(ORDENES).map(([value, { label }]) => ({ label, value }))

type Parametro = string | string[] | undefined

const leerTexto = (parametro: Parametro): string | undefined => {
  const texto = Array.isArray(parametro) ? parametro[0] : parametro
  // Postgres rechaza el carácter nulo.
  return texto?.replaceAll('\0', '').trim().slice(0, 100) || undefined
}

/** Acepta la cifra como se escribe en España: «30.000», «30 000 €», «30.000,50», «80.000 km». */
const CIFRA = /^(\d{1,3}(?:[.\s]\d{3})+|\d+)(?:,\d+)?\s*(?:€|euros|km|cv)?$/i

const leerNumero = (parametro: Parametro): number | undefined => {
  const entero = CIFRA.exec(leerTexto(parametro) ?? '')?.[1].replace(/\D/g, '')
  return entero && entero.length <= 9 ? Number(entero) : undefined
}

const leerOpcion = (parametro: Parametro, opciones: Opcion[]): string | undefined => {
  const texto = leerTexto(parametro)
  return opciones.some(({ value }) => value === texto)
    ? texto
    : undefined
}

/** Lee los filtros de la URL y descarta en silencio lo que no sea válido. */
export const leerFiltros = (params: Record<string, Parametro>): FiltrosVehiculos => {
  const filtros: FiltrosVehiculos = {
    q: leerTexto(params.q),
    marca: leerTexto(params.marca),
    modelo: leerTexto(params.modelo),
    precioMin: leerNumero(params.precioMin),
    precioMax: leerNumero(params.precioMax),
    anioMin: leerNumero(params.anioMin),
    anioMax: leerNumero(params.anioMax),
    kmMax: leerNumero(params.kmMax),
    potenciaMin: leerNumero(params.potenciaMin),
    combustible: leerOpcion(params.combustible, combustibleOptions),
    transmision: leerOpcion(params.transmision, transmisionOptions),
    distintivo: leerOpcion(params.distintivo, distintivoOptions),
    carroceria: leerOpcion(params.carroceria, carroceriaOptions),
    traccion: leerOpcion(params.traccion, traccionOptions),
    orden: leerOpcion(params.orden, ordenOptions) as OrdenVehiculos | undefined,
  }
  return Object.fromEntries(
    Object.entries(filtros).filter(([, valor]) => valor !== undefined),
  ) as FiltrosVehiculos
}

const MENSAJE_WHATSAPP_GENERICO = 'Hola, me gustaría recibir información sobre vuestros vehículos.'

/** Devuelve null si no hay número configurado, para no pintar un botón roto. */
const enlaceWhatsApp = (telefono: string | null | undefined, mensaje: string): string | null => {
  // wa.me exige solo dígitos con prefijo internacional, sin «+» ni «00».
  const digitos = (telefono ?? '').replace(/\D/g, '').replace(/^00/, '')
  const esMovilSinPrefijo = /^[67]\d{8}$/.test(digitos)
  const numero = esMovilSinPrefijo ? `34${digitos}` : digitos
  return numero ? `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}` : null
}

/** Enlace de WhatsApp sin Vehículo asociado (cabecera, pie, botón flotante). */
export const buildWhatsAppLinkGenerico = (telefono: string | null | undefined): string | null =>
  enlaceWhatsApp(telefono, MENSAJE_WHATSAPP_GENERICO)

type Nombre = Pick<Vehiculo, 'marca' | 'modelo' | 'version'>

/** Nombre completo de un Vehículo: marca, modelo y versión, si la tiene. */
export const nombreVehiculo = ({ marca, modelo, version }: Nombre): string =>
  [marca, modelo, version].filter(Boolean).join(' ')

/** Enlace de WhatsApp de una Ficha: el mensaje identifica el Vehículo y lleva su URL absoluta. */
export const buildWhatsAppLink = (
  vehiculo: Nombre,
  telefonoEmpresa: string | null | undefined,
  urlFicha: string,
): string | null =>
  enlaceWhatsApp(telefonoEmpresa, `Hola, me interesa el ${nombreVehiculo(vehiculo)}: ${urlFicha}`)

const MAX_SIMILARES = 4
const MARGEN_PRECIO = 0.25

type DatosSimilitud = Pick<
  Vehiculo,
  'id' | 'marca' | 'carroceria' | 'precio' | 'estadoComercial' | '_status' | 'createdAt'
>

const esDelStock = ({ _status, estadoComercial }: DatosSimilitud) =>
  _status === 'published' && ESTADOS_STOCK.includes(estadoComercial)

/**
 * Vehículos del Stock para el final de una Ficha: misma marca o misma carrocería y
 * precio ±25 %. Si no llegan a cuatro, completa con los últimos publicados.
 */
export const vehiculosSimilares = <T extends DatosSimilitud>(
  vehiculo: DatosSimilitud,
  candidatos: T[],
): T[] => {
  const esSimilar = ({ marca, carroceria, precio }: T) =>
    (marca === vehiculo.marca || carroceria === vehiculo.carroceria) &&
    Math.abs(precio - vehiculo.precio) <= vehiculo.precio * MARGEN_PRECIO

  const recientes = candidatos
    .filter((candidato) => candidato.id !== vehiculo.id && esDelStock(candidato))
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))

  return [
    ...recientes.filter(esSimilar),
    ...recientes.filter((candidato) => !esSimilar(candidato)),
  ].slice(0, MAX_SIMILARES)
}
