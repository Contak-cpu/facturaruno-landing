'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/site/logo'
import { PILL } from '@/components/site/primitives'
import { NAV, SITE } from '@/components/site/site-config'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Inicio" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 text-[11px] font-extrabold uppercase tracking-[0.14em] md:flex">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className="text-white/55 transition-colors hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.14em] md:flex">
          <a
            href={SITE.loginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 transition-colors hover:text-white"
          >
            Ingresar
          </a>
          <a
            href={SITE.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${PILL} bg-primary text-[#0a0a0a] hover:bg-primary/90`}
          >
            Empezá ahora <span aria-hidden>→</span>
          </a>
        </div>

        <button
          type="button"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 place-items-center rounded-lg border border-white/10 text-white md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#080808] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1 text-sm font-bold uppercase tracking-[0.1em]">
            {NAV.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-4">
            <a
              href={SITE.loginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg px-3 py-3 text-sm font-bold uppercase tracking-[0.1em] text-white/70 hover:text-white"
            >
              Ingresar
            </a>
            <a
              href={SITE.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${PILL} justify-center bg-primary text-[#0a0a0a] hover:bg-primary/90`}
            >
              Empezá ahora <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
