import Link from 'next/link'
import { Logo } from '@/components/site/logo'
import { FOOTER_GROUPS, SITE } from '@/components/site/site-config'

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              Facturación electrónica AFIP/ARCA desde tus ventas. Parte del ecosistema{' '}
              <a
                href={SITE.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 underline-offset-2 hover:text-white hover:underline"
              >
                facil.uno
              </a>
              .
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-white/40">
                {group.title}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {group.links.map((l) =>
                  l.external ? (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/60 transition-colors hover:text-white"
                      >
                        {l.label}
                      </a>
                    </li>
                  ) : (
                    <li key={l.label}>
                      <Link href={l.href} className="text-white/60 transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-[12px] text-white/40 sm:flex-row">
          <p>© {SITE.year} {SITE.name} · Facturación electrónica</p>
          <p className="text-center sm:text-right">
            Sitio informativo. La emisión de comprobantes se realiza dentro de facil.uno.
          </p>
        </div>
      </div>
    </footer>
  )
}
