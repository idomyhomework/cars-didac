import type { Option } from 'payload'

/** Opciones de dominio compartidas entre Vehículos y el formulario «a la carta». */

export const combustibleOptions: Option[] = [
  { label: 'Gasolina', value: 'gasolina' },
  { label: 'Diésel', value: 'diesel' },
  { label: 'Híbrido', value: 'hibrido' },
  { label: 'Híbrido enchufable', value: 'hibrido_enchufable' },
  { label: 'Eléctrico', value: 'electrico' },
  { label: 'GLP', value: 'glp' },
  { label: 'GNC', value: 'gnc' },
]

export const transmisionOptions: Option[] = [
  { label: 'Manual', value: 'manual' },
  { label: 'Automático', value: 'automatico' },
]

export const traccionOptions: Option[] = [
  { label: 'Delantera', value: 'delantera' },
  { label: 'Trasera', value: 'trasera' },
  { label: 'Total (4x4)', value: 'total' },
]

export const carroceriaOptions: Option[] = [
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

export const distintivoOptions: Option[] = [
  { label: 'CERO', value: 'cero' },
  { label: 'ECO', value: 'eco' },
  { label: 'C', value: 'c' },
  { label: 'B', value: 'b' },
  { label: 'Sin distintivo', value: 'sin' },
]
