import { motion, useReducedMotion } from 'framer-motion'
import type { LandingContent } from '@/config/content'
import { Reveal } from '@/components/ui/Reveal'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { CtaLinha } from '@/components/sections/CtaLinha'
import { asset, cn, EASE } from '@/lib/utils'

const GIROS = ['-rotate-[2.5deg]', 'rotate-[2deg]', '-rotate-[1.5deg]', 'rotate-[2.5deg]']

type Grafico = NonNullable<LandingContent['numeros']['grafico']>

/* Só em metas: Janeiro (31 dias) contra o hábito novo (66 dias), um traço por
   dia, como as linhas do símbolo da marca. Os traços sobem ao entrar na tela. */
function LinhasDias({ grafico }: { grafico: Grafico }) {
  const reduce = useReducedMotion()
  const total = Math.max(...grafico.linhas.map((l) => l.dias))
  return (
    <figure className="mx-auto mt-16 max-w-[52rem] md:mt-20">
      <div className="flex flex-col gap-8">
        {grafico.linhas.map((linha, li) => (
          <div key={linha.rotulo}>
            <div className="mb-3 flex items-baseline justify-between gap-4">
              <span className="text-[15px] font-semibold tracking-[0.14em] text-marfim uppercase">{linha.rotulo}</span>
              <span className={cn('font-numeric text-2xl font-light md:text-3xl', li === 0 ? 'text-nevoa' : 'text-menta')}>
                {linha.valor}
              </span>
            </div>
            <div
              role="img"
              aria-label={`${linha.rotulo}: ${linha.valor}`}
              className="grid h-12 items-end gap-[2px] md:h-16 md:gap-[3px]"
              style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: linha.dias }, (_, i) => (
                <motion.span
                  key={i}
                  className={cn('block h-full origin-bottom rounded-full', li === 0 ? 'bg-nevoa/60' : 'bg-menta')}
                  {...(reduce
                    ? {}
                    : {
                        initial: { scaleY: 0 },
                        whileInView: { scaleY: 1 },
                        viewport: { once: true, margin: '0px 0px -15% 0px' },
                        transition: { duration: 0.6, ease: EASE, delay: li * 0.35 + i * 0.014 },
                      })}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-6 text-center text-[17px] text-balance text-marfim md:text-left">{grafico.legenda}</figcaption>
    </figure>
  )
}

export function Numeros({ content }: { content: LandingContent }) {
  const { numeros } = content
  return (
    <section className="section-y bg-[linear-gradient(to_bottom,var(--color-abismo),var(--color-floresta))]">
      <div className="container-site">
        <Reveal>
          <SectionTitle>{numeros.titulo}</SectionTitle>
        </Reveal>

        {/* Prints reais das matérias, como recortes sobre a mesa. */}
        <div className="mx-auto mt-12 grid max-w-[60rem] grid-cols-2 items-center gap-x-4 gap-y-6 md:mt-16 md:gap-x-10 md:gap-y-10">
          {numeros.prints.map((print, i) => (
            <Reveal key={print.src} delay={i * 0.07} y={14} className={cn(i % 2 === 1 && 'md:translate-y-8')}>
              <img
                src={asset(print.src)}
                alt={print.alt}
                width={print.w}
                height={print.h}
                loading="lazy"
                className={cn('w-full bg-white shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)]', GIROS[i])}
              />
            </Reveal>
          ))}
        </div>

        <div className="mx-auto mt-16 grid max-w-[52rem] gap-12 text-center md:mt-24 md:grid-cols-2 md:gap-0">
          {numeros.stats.map((stat, i) => (
            <Reveal
              key={stat.valor}
              delay={i * 0.08}
              className={cn('flex flex-col items-center px-4 md:px-10', i === 1 && 'md:border-l md:border-marfim/15')}
            >
              <strong className="font-numeric text-[clamp(3.25rem,2.4rem+3.2vw,5rem)] leading-none font-light whitespace-nowrap tracking-[-0.03em] text-menta">
                {stat.valor}
              </strong>
              <span className="mt-4 max-w-[19rem] text-[17px] leading-relaxed text-balance text-marfim">{stat.texto}</span>
            </Reveal>
          ))}
        </div>

        {numeros.grafico && <LinhasDias grafico={numeros.grafico} />}

        <Reveal>
          <p className="mx-auto mt-16 max-w-[42rem] text-center font-display text-[clamp(1.4rem,1.1rem+1.2vw,2rem)] leading-snug font-medium text-balance text-marfim md:mt-20">
            {numeros.fecho}
          </p>
        </Reveal>
        <CtaLinha />
      </div>
    </section>
  )
}
