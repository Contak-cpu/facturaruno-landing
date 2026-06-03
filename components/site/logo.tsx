import { FileText } from 'lucide-react'

// Isotipo + wordmark. Usa text-primary/bg-primary para seguir el color de marca.
export function Logo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid size-8 place-items-center rounded-lg bg-primary text-white shadow-lg shadow-primary/30">
        <FileText className="size-4" strokeWidth={2.4} />
      </span>
      {!collapsed && (
        <span className="flex items-baseline gap-1 text-lg font-bold tracking-tight text-white">
          Fácil<span className="text-primary">Uno</span>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/40">
            Facturación
          </span>
        </span>
      )}
    </div>
  )
}
