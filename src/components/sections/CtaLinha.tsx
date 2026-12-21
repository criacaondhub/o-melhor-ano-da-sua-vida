import { CTA } from '@/config/content'
import { CtaButton } from '@/components/ui/CtaButton'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/utils'

/* Botão de fim de seção: leva até o formulário do topo. */
export function CtaLinha({
  label = CTA.padrao,
  tom,
  className,
}: {
  label?: string
  tom?: 'claro' | 'escuro'
  className?: string
}) {
  return (
    <Reveal className={cn('mt-12 flex justify-center md:mt-14', className)}>
      <CtaButton tom={tom} className="max-w-[26rem]">
        {label}
      </CtaButton>
    </Reveal>
  )
}
