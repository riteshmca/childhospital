import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Logo } from '../components/common/Logo'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-cream via-mint to-sky px-6 text-center">
      <Logo />
      <p className="mt-12 font-display text-7xl font-black text-brand-600">404</p>
      <h1 className="mt-4 text-2xl font-extrabold">This page could not be found</h1>
      <p className="mt-3 max-w-sm text-muted">The page you are looking for may have moved or no longer exists.</p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-800 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
      >
        <ArrowLeft size={17} aria-hidden="true" />
        Back to home
      </Link>
    </main>
  )
}
