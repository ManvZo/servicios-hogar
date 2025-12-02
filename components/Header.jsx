import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-6">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div>
          <Link href="/"><a className="flex items-center gap-3"><img src="/logo.svg" alt="logo" width={140} /></a></Link>
        </div>
        <nav className="flex gap-4">
          <Link href="#"><a>Servicios</a></Link>
          <Link href="/admin"><a>Admin</a></Link>
          <a href="https://wa.me/519XXXXXXXXX?text=Hola%20quiero%20un%20presupuesto" target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </div>
    </header>
  )
}
