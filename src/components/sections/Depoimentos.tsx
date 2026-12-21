import type { LandingContent } from '@/config/content'
import { Reveal } from '@/components/ui/Reveal'
import { Rich } from '@/components/ui/Rich'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { CtaLinha } from '@/components/sections/CtaLinha'

/* Seção clara (Marfim) no meio da página, para quebrar o ritmo do verde. */
export function Depoimentos({ content }: { content: LandingContent }) {
  const { depoimentos } = content
  return (
    <section className="section-y bg-marfim text-abismo">
      <div className="container-site">
        <Reveal>
          <SectionTitle className="text-abismo">{depoimentos.titulo}</SectionTitle>
        </Reveal>

        <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-3 lg:gap-6">
          {depoimentos.itens.map((dep, i) => (
            <Reveal key={dep.nome} delay={i * 0.07} className="h-full">
              <figure className="flex h-full flex-col items-center rounded-[24px] border border-abismo/8 bg-white p-7 text-center md:p-8 lg:items-start lg:text-left">
                <blockquote className="flex-1 text-[16px] leading-relaxed text-balance text-abismo">
                  <Rich text={dep.texto} strongClass="text-esmeralda font-semibold" />
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3">
                  <span
                    aria-hidden
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-esmeralda font-display text-lg font-semibold text-marfim"
                  >
                    {dep.nome.charAt(0)}
                  </span>
                  <span className="text-left">
                    <span className="block font-semibold text-abismo">{dep.nome}</span>
                    <span className="block text-[13px] font-medium tracking-[0.08em] text-esmeralda uppercase">{dep.origem}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <CtaLinha tom="escuro" />
      </div>
    </section>
  )
}
