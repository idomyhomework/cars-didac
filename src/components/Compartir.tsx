'use client'

import React, { useState } from 'react'

const MENSAJES = {
  copiado: 'Enlace copiado.',
  error: 'No se ha podido copiar. Copia la dirección desde la barra del navegador.',
}

/** Enlaces para compartir una Ficha. Son enlaces normales: no cargan nada de terceros. */
export function Compartir({ titulo, url }: { titulo: string; url: string }) {
  const [resultado, setResultado] = useState<keyof typeof MENSAJES | null>(null)

  const texto = encodeURIComponent(titulo)
  const enlace = encodeURIComponent(url)
  const redes = [
    { nombre: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${titulo}: ${url}`)}` },
    { nombre: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${enlace}` },
    { nombre: 'X', href: `https://x.com/intent/post?text=${texto}&url=${enlace}` },
    { nombre: 'Telegram', href: `https://t.me/share/url?url=${enlace}&text=${texto}` },
  ]

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setResultado('copiado')
    } catch {
      // Sin permiso, o página servida sin HTTPS.
      setResultado('error')
    }
  }

  return (
    <section className="compartir" aria-labelledby="compartir-titulo">
      <h2 id="compartir-titulo">Compartir</h2>
      <ul>
        {redes.map(({ nombre, href }) => (
          <li key={nombre}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Compartir en ${nombre} (se abre en otra ventana)`}
            >
              {nombre}
            </a>
          </li>
        ))}
        <li>
          <button type="button" onClick={copiar}>
            Copiar enlace
          </button>
        </li>
      </ul>
      <p role="status">{resultado && MENSAJES[resultado]}</p>
    </section>
  )
}
