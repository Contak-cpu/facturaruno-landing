import type { ComponentType, ReactNode } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

// Píldora base (botones / chips de acción)
export const PILL =
  'inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[12px] font-extrabold uppercase tracking-[0.14em] transition-colors'

// Botón CTA reutilizable. Externo por defecto (abre el ecosistema facil.uno).
export function CTAButton({
  href,
  children,
  variant = 'primary',
  external = true,
  className,
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'outline'
  external?: boolean
  className?: string
}) {
  const styles =
    variant === 'primary'
      ? 'bg-primary text-[#0a0a0a] hover:bg-primary/90'
      : 'border border-white/20 text-white hover:bg-white hover:text-[#0a0a0a]'
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(PILL, styles, 'justify-center', className)}
    >
      {children}
    </a>
  )
}

export function Reassure({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Check className="size-4 text-emerald-400" /> {children}
    </span>
  )
}

// Eyebrow numerado: "01 / Cómo funciona"
export function NumberedLabel({ n, label }: { n: string; label: string }) {
  return (
    <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/40">
      <span className="text-primary">{n}</span> / {label}
    </p>
  )
}

// Encabezado de sección centrado (eyebrow + título + subtítulo opcional)
export function SectionHeading({
  eyebrow,
  n,
  title,
  subtitle,
  className,
}: {
  eyebrow: string
  n?: string
  title: ReactNode
  subtitle?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('mx-auto max-w-2xl text-center', className)}>
      {n ? (
        <NumberedLabel n={n} label={eyebrow} />
      ) : (
        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      )}
      <h2 className="mt-5 text-3xl font-extrabold uppercase leading-[1] tracking-[-0.02em] sm:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-pretty text-white/55">{subtitle}</p>}
    </div>
  )
}

export function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div>
      <div className="text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">{value}</div>
      <p className="mt-2 text-sm leading-snug text-white/50">{label}</p>
    </div>
  )
}

// Tarjeta oscura estándar
export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-2xl border border-white/10 bg-white/[0.03] p-6', className)}>
      {children}
    </div>
  )
}

// Tarjeta clara (para mini-UIs / mockups)
export function MiniCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-2xl bg-white p-4 text-neutral-900 shadow-xl shadow-primary/5', className)}>
      {children}
    </div>
  )
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-lg border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[13px] text-white/80">
      {children}
    </span>
  )
}

// Tarjeta de feature con ícono
export function FeatureCard({
  icon: Icon,
  title,
  children,
}: {
  icon: ComponentType<{ className?: string }>
  title: string
  children: ReactNode
}) {
  return (
    <Card className="h-full">
      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
        <Icon className="size-5" />
      </span>
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-white/55">{children}</p>
    </Card>
  )
}

// Fila de feature: texto a un lado, mini-UI al otro
export function FeatureRow({
  id,
  tag,
  title,
  text,
  chips,
  mini,
  reverse = false,
}: {
  id?: string
  tag: string
  title: string
  text: string
  chips?: string[]
  mini: ReactNode
  reverse?: boolean
}) {
  return (
    <section id={id} className="border-t border-white/10 px-5 sm:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 py-16 md:grid-cols-2">
        <div className={reverse ? 'md:order-2' : ''}>
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-primary">{tag}</p>
          <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-[-0.01em] sm:text-3xl">
            {title}
          </h3>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-white/60">{text}</p>
          {chips && (
            <div className="mt-5 flex flex-wrap gap-2">
              {chips.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </div>
          )}
        </div>
        <div className={reverse ? 'md:order-1' : ''}>{mini}</div>
      </div>
    </section>
  )
}

// Lista con checks verdes
export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('space-y-3 text-sm', className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-white/80">
          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
