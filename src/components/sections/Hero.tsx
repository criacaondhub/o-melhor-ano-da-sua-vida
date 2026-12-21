import { motion, useReducedMotion } from 'framer-motion'
import { TbBroadcast, TbCalendarEvent } from 'react-icons/tb'
import { EVENTO, FOTOS, type LandingContent } from '@/config/content'
import { LeadForm } from '@/components/ui/LeadForm'
import { Rich } from '@/components/ui/Rich'
import { asset, cn, EASE, srcSet } from '@/lib/utils'

type Props = { content: LandingContent }

/* Data e formato da imersão, numa linha discreta (sem caixa). */
function DataEvento({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        'flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-sans text-[12px] leading-none font-semibold tracking-[0.18em] text-marfim uppercase lg:justify-start',
        className,
      )}
    >
      <span className="flex items-center gap-2">
        <TbCalendarEvent aria-hidden className="size-4 text-menta" />
        {EVENTO.dataLinha}
      </span>
      <span className="flex items-center gap-2">
        <TbBroadcast aria-hidden className="size-4 text-menta" />
        {EVENTO.formato}
      </span>
    </p>
  )
}

export function Hero({ content }: Props) {
  const reduce = useReducedMotion()
  const { hero, origem } = content

  /* Entrada: a foto assenta (1.05 → 1) enquanto aparece; o título sobe; o
     resto vem em seguida, na ordem de leitura. */
  const rise = (delay: number, y = 20) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, ease: EASE, delay },
        }

  return (
    <section className="grain relative overflow-hidden bg-abismo">
      {/* Fundo: o degradê do KV, escuro em cima para a foto (fundo preto) se
          fundir, e a faixa de linhas do símbolo subindo da base. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,var(--color-abismo)_0%,var(--color-abismo)_40%,var(--color-floresta)_100%)]"
      />
      <img
        aria-hidden
        alt=""
        src={asset('assets/pattern/faixa-linhas_1920x600_menta.svg')}
        className="absolute inset-x-0 bottom-0 -z-10 h-[30%] w-full object-cover object-bottom opacity-[0.18] [mask-image:linear-gradient(to_top,#000_10%,transparent)]"
      />

      {/* Topo: logo e, no desktop, a data logo abaixo dele. */}
      <header className="container-site relative z-20 flex flex-col items-center pt-7 lg:items-start lg:gap-5 lg:pt-9">
        <motion.img
          src={asset('assets/logo/logo-horizontal_negativa.svg')}
          alt="O Melhor Ano da Sua Vida"
          width={1007}
          height={241}
          className="w-[150px] lg:w-[184px]"
          {...rise(0, 10)}
        />
        <motion.div className="hidden lg:block" {...rise(0.1, 10)}>
          <DataEvento />
        </motion.div>
      </header>

      <div className="container-site relative lg:static lg:grid lg:min-h-[calc(100svh-6rem)] lg:grid-cols-12 lg:items-center">
        {/* Foto: no mobile entre o logo e o título; no desktop na metade
            direita, encostada no texto. A foto é recortada (fundo
            transparente), então não há retângulo nem moldura. */}
        <div className="relative -mx-6 -mt-2 h-[min(52svh,460px)] md:-mx-10 lg:absolute lg:top-0 lg:right-0 lg:left-auto lg:mx-0 lg:mt-0 lg:h-svh lg:w-[50%]">
          <motion.img
            src={asset(FOTOS.hero.src)}
            srcSet={srcSet(FOTOS.hero)}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt={FOTOS.hero.alt}
            width={FOTOS.hero.w}
            height={FOTOS.hero.h}
            fetchPriority="high"
            className="photo-fade absolute inset-x-0 bottom-0 h-[calc(100%-1.5rem)] w-full object-cover object-top lg:h-[92%] lg:object-contain lg:object-[30%_100%]"
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, scale: 1.05 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 1, ease: EASE },
                })}
          />
        </div>

        <div className="relative z-10 -mt-16 pb-16 text-center md:-mt-24 lg:col-span-6 lg:mt-0 lg:pt-6 lg:pb-24 lg:text-left">
          <motion.h1
            className="mx-auto max-w-[36rem] font-display text-[clamp(2rem,1.3rem+2.4vw,3.1rem)] leading-[1.06] font-semibold tracking-[-0.025em] text-balance text-marfim lg:mx-0"
            {...rise(0.15, 28)}
          >
            <Rich text={hero.h1.join(' ')} />
          </motion.h1>

          <motion.p
            className="mx-auto mt-6 max-w-[32rem] text-[17px] leading-relaxed text-balance text-marfim md:text-lg lg:mx-0"
            {...rise(0.3)}
          >
            <Rich text={hero.sub} strongClass="text-menta font-semibold" />
          </motion.p>

          {/* Box translúcido (vidro): no celular leva a data e o formulário;
              no desktop a data já está embaixo do logo. */}
          <motion.div
            className="mx-auto mt-9 max-w-[28rem] rounded-[28px] border border-marfim/15 bg-marfim/[0.06] p-5 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-6 lg:mx-0"
            {...rise(0.42)}
          >
            <DataEvento className="mb-5 border-b border-marfim/12 pb-5 lg:hidden" />
            <LeadForm origem={origem} titulo={hero.formTitulo} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
