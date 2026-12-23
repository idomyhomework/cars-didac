export type Opcion = { label: string; value: string }

export const etiqueta = (opciones: Opcion[], valor: string | null | undefined) =>
  opciones.find(({ value }) => value === valor)?.label

/** Opciones de dominio compartidas entre Vehículos y el formulario «a la carta». */

export const estadoComercialOptions: Opcion[] = [
  { label: 'Disponible', value: 'disponible' },
  { label: 'Reservado', value: 'reservado' },
  { label: 'Vendido', value: 'vendido' },
]

export const combustibleOptions: Opcion[] = [
  { label: 'Gasolina', value: 'gasolina' },
  { label: 'Diésel', value: 'diesel' },
  { label: 'Híbrido', value: 'hibrido' },
  { label: 'Híbrido enchufable', value: 'hibrido_enchufable' },
  { label: 'Eléctrico', value: 'electrico' },
  { label: 'GLP', value: 'glp' },
  { label: 'GNC', value: 'gnc' },
]

export const transmisionOptions: Opcion[] = [
  { label: 'Manual', value: 'manual' },
  { label: 'Automático', value: 'automatico' },
]

export const traccionOptions: Opcion[] = [
  { label: 'Delantera', value: 'delantera' },
  { label: 'Trasera', value: 'trasera' },
  { label: 'Total (4x4)', value: 'total' },
]

export const carroceriaOptions: Opcion[] = [
  { label: 'Berlina', value: 'berlina' },
  { label: 'SUV / Todoterreno', value: 'suv' },
  { label: 'Familiar', value: 'familiar' },
  { label: 'Coupé', value: 'coupe' },
  { label: 'Cabrio', value: 'cabrio' },
  { label: 'Monovolumen', value: 'monovolumen' },
  { label: 'Pick-up', value: 'pickup' },
  { label: 'Furgoneta', value: 'furgoneta' },
  { label: 'Deportivo', value: 'deportivo' },
  { label: 'Otro', value: 'otro' },
]

export const distintivoOptions: Opcion[] = [
  { label: 'CERO', value: 'cero' },
  { label: 'ECO', value: 'eco' },
  { label: 'C', value: 'c' },
  { label: 'B', value: 'b' },
  { label: 'Sin distintivo', value: 'sin' },
]

export const serviciosOptions: Opcion[] = [
  { label: 'Garantía', value: 'garantia' },
  { label: 'Financiación', value: 'financiacion' },
  { label: 'Transporte nacional', value: 'transporte' },
  { label: 'Cambio de titularidad', value: 'cambio_titularidad' },
]
