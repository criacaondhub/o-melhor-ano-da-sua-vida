import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/* Título de seção (h2): Instrument Sans 600, centralizado no celular. */
export function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        'mx-auto max-w-[44rem] text-center font-display text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance',
        className,
      )}
    >
      {children}
    </h2>
  )
}
