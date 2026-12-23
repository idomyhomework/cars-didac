import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="placeholder">
      <h1>PLATINUMDIDACCARS</h1>
      <p>Calidad y Lujo — web en construcción.</p>
      <p>
        Panel de administración en <Link href="/admin">/admin</Link>.
      </p>
    </main>
  )
}
