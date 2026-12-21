import { BIO, CTA, FOTOS, type LandingContent } from '@/config/content'
import { Reveal } from '@/components/ui/Reveal'
import { Rich } from '@/components/ui/Rich'
import { CtaLinha } from '@/components/sections/CtaLinha'
import { asset } from '@/lib/utils'

/* Quem está por trás: foto da banheira de gelo + história do Marcelo. */
export function Bio({ content }: { content: LandingContent }) {
  const paragrafos = [...BIO.paragrafos, content.bioFecho]
  return (
    <section className="section-y relative overflow-hidden bg-abismo">
      <div className="container-site lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
        <Reveal y={14} className="mx-auto max-w-[26rem] lg:col-span-5 lg:max-w-none">
          <img
            src={asset(FOTOS.gelo.src)}
            alt={FOTOS.gelo.alt}
            width={FOTOS.gelo.w}
            height={FOTOS.gelo.h}
            loading="lazy"
            className="w-full grayscale [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]"
          />
        </Reveal>

        <div className="mt-8 text-center lg:col-span-7 lg:mt-0 lg:text-left">
          <Reveal>
            <p className="font-sans text-[12px] leading-snug font-semibold tracking-[0.2em] text-menta uppercase">{BIO.label}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mx-auto mt-5 max-w-[40rem] font-display text-[clamp(1.6rem,1.15rem+1.8vw,2.4rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-balance text-marfim lg:mx-0">
              {BIO.citacao}
            </h2>
          </Reveal>
          <div className="mx-auto mt-8 flex max-w-[38rem] flex-col gap-5 lg:mx-0">
            {paragrafos.map((p, i) => (
              <Reveal key={i} delay={0.04 * i}>
                <p className="text-[17px] leading-relaxed text-balance text-marfim">
                  <Rich text={p} strongClass="text-menta font-semibold" />
                </p>
              </Reveal>
            ))}
          </div>
          <CtaLinha label={CTA.bio} className="lg:justify-start" />
        </div>
      </div>
    </section>
  )
}
