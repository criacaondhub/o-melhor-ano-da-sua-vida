import { TbCheck } from 'react-icons/tb'
import { FOTOS, type LandingContent } from '@/config/content'
import { Reveal } from '@/components/ui/Reveal'
import { Rich } from '@/components/ui/Rich'
import { CtaLinha } from '@/components/sections/CtaLinha'
import { asset } from '@/lib/utils'

/* O que a imersão entrega. A foto do xadrez (PNG/WebP com transparência, já
   espelhada: peças à esquerda) ocupa a largura toda da seção no desktop, e o
   texto fica na metade direita, sobre a parte transparente. */
export function Mecanismo({ content }: { content: LandingContent }) {
  const { mecanismo } = content
  return (
    <section className="grain section-y relative overflow-hidden bg-profundo">
      <Reveal y={14} className="relative -mt-10 -mb-8 md:-mt-20 lg:absolute lg:top-1/2 lg:left-0 lg:m-0 lg:w-[72%] xl:w-[80%] xl:max-w-[1400px] lg:-translate-y-1/2">
        <img
          src={asset(FOTOS.xadrez.src)}
          alt={FOTOS.xadrez.alt}
          width={FOTOS.xadrez.w}
          height={FOTOS.xadrez.h}
          loading="lazy"
          className="ml-[3%] w-[150%] max-w-none lg:ml-0 lg:w-full"
        />
      </Reveal>

      <div className="container-site relative lg:grid lg:grid-cols-12">
        <div className="text-center lg:col-span-7 lg:col-start-6 lg:text-left xl:col-span-6 xl:col-start-7">
          <Reveal>
            <h2 className="mx-auto max-w-[40rem] font-display text-[clamp(1.75rem,1.2rem+2vw,2.6rem)] leading-[1.1] font-semibold tracking-[-0.02em] text-balance text-marfim lg:mx-0">
              {mecanismo.titulo}
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-6 text-[17px] leading-relaxed text-balance text-marfim md:text-lg">{mecanismo.intro}</p>
          </Reveal>

          <ul className="mt-8 flex flex-col gap-6">
            {mecanismo.itens.map((item, i) => (
              <li key={i}>
                <Reveal delay={i * 0.06} className="flex flex-col items-center gap-3 lg:flex-row lg:items-start lg:gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-menta text-abismo">
                    <TbCheck aria-hidden className="size-[18px]" strokeWidth={2.5} />
                  </span>
                  <p className="max-w-[34rem] text-[17px] leading-relaxed text-balance text-marfim lg:pt-0.5">
                    <Rich text={item} strongClass="text-menta font-semibold" />
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal>
            <blockquote className="mx-auto mt-10 max-w-[36rem] font-display text-[clamp(1.25rem,1rem+1vw,1.6rem)] leading-snug font-medium text-balance text-nevoa lg:mx-0">
              {mecanismo.citacao}
            </blockquote>
          </Reveal>
          <CtaLinha className="lg:justify-start" />
        </div>
      </div>
    </section>
  )
}
