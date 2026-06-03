import Link from 'next/link'
import { PageShell } from '@/components/site/page-shell'
import { PILL } from '@/components/site/primitives'

export default function NotFound() {
  return (
    <PageShell>
      <section className="mx-auto flex max-w-2xl flex-col items-center px-5 py-32 text-center sm:px-8">
        <p className="font-mono text-7xl font-extrabold text-primary">404</p>
        <h1 className="mt-6 text-3xl font-extrabold uppercase tracking-[-0.02em] sm:text-4xl">
          Página no encontrada
        </h1>
        <p className="mt-4 text-white/55">
          El comprobante que buscás no existe (todavía). Volvé al inicio para seguir.
        </p>
        <Link href="/" className={`mt-8 ${PILL} bg-primary text-[#0a0a0a] hover:bg-primary/90`}>
          Volver al inicio
        </Link>
      </section>
    </PageShell>
  )
}
