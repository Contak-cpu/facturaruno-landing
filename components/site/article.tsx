import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { CTAButton } from '@/components/site/primitives'
import { SITE } from '@/components/site/site-config'

// Layout de artículo educativo. `prose` estiliza el contenido a mano (sin plugin).
export function Article({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string
  title: string
  intro: string
  children: ReactNode
}) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <Link
        href="/educacion"
        className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-white/45 transition-colors hover:text-white"
      >
        <ArrowLeft className="size-3.5" /> Aprendé
      </Link>

      <p className="mt-8 text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h1 className="mt-4 text-balance text-3xl font-extrabold uppercase leading-[1.02] tracking-[-0.02em] sm:text-5xl">
        {title}
      </h1>
      <p className="mt-6 text-pretty text-lg leading-relaxed text-white/60">{intro}</p>

      <div className="prose-fb mt-10 space-y-6">{children}</div>

      {/* Cierre con CTA */}
      <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.03] p-7 text-center">
        <p className="text-sm text-white/55">¿Listo para facturar tus ventas sin entrar a AFIP?</p>
        <div className="mt-4 flex justify-center">
          <CTAButton href={SITE.appUrl}>
            Empezá en facil.uno <ArrowRight className="size-4" />
          </CTAButton>
        </div>
      </div>
    </article>
  )
}

// Subtítulo de sección dentro de un artículo
export function H2({ children }: { children: ReactNode }) {
  return <h2 className="!mt-10 text-xl font-extrabold tracking-tight text-white sm:text-2xl">{children}</h2>
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-[16px] leading-relaxed text-white/65">{children}</p>
}

export function UL({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-white/65 marker:text-primary">{children}</ul>
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-primary/30 bg-primary/[0.06] p-5 text-[15px] leading-relaxed text-white/75">
      {children}
    </div>
  )
}
