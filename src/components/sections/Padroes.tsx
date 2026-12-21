import { TbX } from 'react-icons/tb'
import type { LandingContent } from '@/config/content'
import { Reveal } from '@/components/ui/Reveal'
import { Rich } from '@/components/ui/Rich'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { CtaLinha } from '@/components/sections/CtaLinha'

/* Só na LP de prosperidade: os quatro padrões que a pessoa reconhece. */
export function Padroes({ content }: { content: LandingContent }) {
  const padroes = content.padroes
  if (!padroes) return null
  return (
    <section className="section-y bg-abismo">
      <div className="container-site">
        <Reveal>
          <SectionTitle>{padroes.titulo}</SectionTitle>
        </Reveal>

        <ul className="mx-auto mt-12 grid max-w-[56rem] gap-x-12 md:mt-16 md:grid-cols-2">
          {padroes.itens.map((item, i) => (
            <li key={i} className="border-t border-marfim/12 py-7 first:border-t-0 md:[&:nth-child(2)]:border-t-0">
              <Reveal delay={i * 0.06} className="flex flex-col items-center gap-4 text-center md:flex-row md:items-start md:text-left">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-dourado/50 text-dourado">
                  <TbX aria-hidden className="size-5" />
                </span>
                <p className="max-w-[26rem] text-[17px] leading-relaxed text-balance text-marfim md:pt-1.5 md:text-lg">{item}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <p className="mx-auto mt-12 max-w-[40rem] text-center font-display text-[clamp(1.4rem,1.1rem+1.2vw,2rem)] leading-snug font-medium text-balance text-marfim md:mt-16">
            <Rich text={padroes.fecho} strongClass="text-menta font-semibold" />
          </p>
        </Reveal>
        <CtaLinha />
      </div>
    </section>
  )
}
