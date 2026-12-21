import { TbPhoto } from 'react-icons/tb'
import { ALCANCE, type FotoTrio, type LandingContent } from '@/config/content'
import { Reveal } from '@/components/ui/Reveal'
import { Rich } from '@/components/ui/Rich'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { asset, cn, srcSet } from '@/lib/utils'

function Slot({ slot, className }: { slot: FotoTrio; className?: string }) {
  if (slot.foto)
    return (
      <img
        src={asset(slot.foto.src)}
        srcSet={srcSet(slot.foto)}
        sizes="(min-width: 1024px) 300px, 30vw"
        alt={slot.foto.alt}
        width={slot.foto.w}
        height={slot.foto.h}
        loading="lazy"
        className={cn('h-full w-full object-cover', slot.pb && 'grayscale', className)}
      />
    )
  /* Vaga sem foto ainda: fica marcada (pendência), com a sugestão do artifact. */
  return (
    <div
      title={slot.sugestao}
      className={cn(
        'pendente flex h-full w-full flex-col items-center justify-center gap-2 p-3 text-center outline-offset-0',
        className,
      )}
    >
      <TbPhoto aria-hidden className="size-6" />
      <span className="text-[11px] leading-tight font-semibold tracking-[0.12em] uppercase">Foto pendente</span>
      <span className="hidden text-[13px] leading-snug text-nevoa md:block">{slot.sugestao}</span>
    </div>
  )
}

export function Alcance({ content }: { content: LandingContent }) {
  const [esq, centro, dir] = content.alcance.trio
  return (
    <section className="section-y relative bg-floresta">
      <div className="container-site">
        <Reveal y={14} className="mx-auto grid max-w-[940px] grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)] items-center gap-3 md:gap-6">
          <Slot slot={esq} className="aspect-[3/4] translate-y-6 md:translate-y-10" />
          <Slot slot={centro} className="aspect-[4/5]" />
          <Slot slot={dir} className="aspect-[3/4] -translate-y-6 md:-translate-y-10" />
        </Reveal>

        <div className="mx-auto mt-16 max-w-[46rem] text-center md:mt-24 lg:max-w-[62rem]">
          <Reveal>
            <SectionTitle className="lg:max-w-[60rem]">
              <Rich text={ALCANCE.titulo} />
            </SectionTitle>
          </Reveal>
          <Reveal delay={0.08}>
            <blockquote className="mx-auto mt-10 max-w-[38rem] font-display text-[clamp(1.25rem,1rem+1vw,1.65rem)] leading-snug font-medium text-balance text-marfim">
              <Rich text={content.alcance.citacao} strongClass="text-menta font-semibold" />
            </blockquote>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-[34rem] text-[17px] leading-relaxed text-balance text-marfim">
              <Rich text={content.alcance.texto} strongClass="text-menta font-semibold" />
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
