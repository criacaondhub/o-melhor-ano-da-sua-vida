import type { IconType } from 'react-icons'
import { TbApple, TbDroplet, TbMoon, TbRun, TbSun } from 'react-icons/tb'
import type { LandingContent } from '@/config/content'
import { Reveal } from '@/components/ui/Reveal'
import { Rich } from '@/components/ui/Rich'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { CtaLinha } from '@/components/sections/CtaLinha'
import { cn } from '@/lib/utils'

const ICONES: Record<string, IconType> = {
  Movimento: TbRun,
  Natureza: TbSun,
  Sono: TbMoon,
  Alimentação: TbApple,
  Hidratação: TbDroplet,
}

/* Só na LP de saúde: os cinco pilares do corpo. */
export function Pilares({ content }: { content: LandingContent }) {
  const pilares = content.pilares
  if (!pilares) return null
  return (
    <section className="section-y bg-floresta">
      <div className="container-site">
        <Reveal>
          <SectionTitle>{pilares.titulo}</SectionTitle>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mx-auto mt-6 max-w-[38rem] text-center text-[17px] leading-relaxed text-balance text-marfim md:text-lg">
            <Rich text={pilares.intro} strongClass="text-menta font-semibold" />
          </p>
        </Reveal>

        <ul className="mx-auto mt-12 grid max-w-[68rem] grid-cols-2 gap-x-4 gap-y-10 md:mt-16 lg:grid-cols-5 lg:gap-0">
          {pilares.itens.map((item, i) => {
            const Icone = ICONES[item.titulo] ?? TbSun
            return (
              <li
                key={item.titulo}
                className={cn(
                  'flex flex-col items-center text-center lg:px-6',
                  i > 0 && 'lg:border-l lg:border-marfim/12',
                  i === pilares.itens.length - 1 && 'col-span-2 lg:col-span-1',
                )}
              >
                <Reveal delay={i * 0.06} className="flex flex-col items-center">
                  <span className="grid size-14 place-items-center rounded-full bg-esmeralda text-menta">
                    <Icone aria-hidden className="size-7" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-marfim">{item.titulo}</h3>
                  <p className="mt-2 max-w-[15rem] text-[15px] leading-relaxed text-balance text-marfim">{item.texto}</p>
                </Reveal>
              </li>
            )
          })}
        </ul>
        <CtaLinha />
      </div>
    </section>
  )
}
