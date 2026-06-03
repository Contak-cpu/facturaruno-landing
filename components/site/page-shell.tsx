import type { ReactNode } from 'react'
import { SiteHeader } from '@/components/site/site-chrome'
import { SiteFooter } from '@/components/site/site-footer'

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  )
}

// Hero estándar para las páginas internas (no la home)
export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string
  title: ReactNode
  subtitle?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 px-5 py-20 sm:px-8 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]"
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h1 className="mt-5 text-balance text-4xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-white/60">{subtitle}</p>
        )}
        {children && <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{children}</div>}
      </div>
    </section>
  )
}
