'use client'

import React, { useEffect } from 'react'

import { IconoLuna, IconoSol } from './iconos'

/** Alterna entre claro y nocturno y recuerda la elección. El CSS muestra el icono que toca. */
export function BotonTema() {
  // El 404 se pinta en el navegador y ahí no se ejecuta el script del layout.
  useEffect(() => {
    try {
      if (localStorage.getItem('tema') === 'oscuro') document.documentElement.dataset.tema = 'oscuro'
    } catch (error) {
      console.warn('No se puede leer el tema elegido.', error)
    }
  }, [])

  const alternar = () => {
    const { dataset } = document.documentElement
    const esOscuro = dataset.tema !== 'oscuro'
    if (esOscuro) dataset.tema = 'oscuro'
    else delete dataset.tema

    try {
      localStorage.setItem('tema', esOscuro ? 'oscuro' : 'claro')
    } catch (error) {
      console.warn('El navegador no permite recordar el tema elegido.', error)
    }
  }

  return (
    <button
      type="button"
      className="boton-icono boton-tema"
      onClick={alternar}
      aria-label="Cambiar entre modo claro y nocturno"
    >
      <IconoLuna />
      <IconoSol />
    </button>
  )
}
