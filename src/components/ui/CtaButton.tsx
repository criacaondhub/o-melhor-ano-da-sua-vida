import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { TbArrowRight } from 'react-icons/tb'
import { cn } from '@/lib/utils'
import { scrollToForm } from '@/lib/lenis'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  arrow?: boolean
}

/* Botão principal: pílula Menta, como as barras arredondadas do símbolo.
   Sem onClick (e fora de um submit), leva até o formulário de inscrição. */
export function CtaButton({ children, className, onClick, arrow = true, type = 'button', ...rest }: Props) {
  return (
    <button
      type={type}
      onClick={onClick ?? (type === 'submit' ? undefined : scrollToForm)}
      className={cn(
        'group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-menta px-7 py-4',
        'font-sans text-[15px] leading-tight font-semibold tracking-[0.04em] text-abismo uppercase',
        'transition-[background-color,transform] duration-300 ease-out hover:bg-nevoa active:scale-[0.97]',
        'disabled:cursor-wait disabled:opacity-70 sm:w-auto',
        className,
      )}
      {...rest}
    >
      <span className="text-balance">{children}</span>
      {arrow && (
        <TbArrowRight
          aria-hidden
          className="size-5 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1"
        />
      )}
    </button>
  )
}
