import { motion, useReducedMotion } from 'framer-motion'
import { TbBroadcast, TbCalendarEvent } from 'react-icons/tb'
import { EVENTO, FOTOS, type LandingContent } from '@/config/content'
import { LeadForm } from '@/components/ui/LeadForm'
import { Rich } from '@/components/ui/Rich'
import { asset, cn, EASE } from '@/lib/utils'

type Props = { content: LandingContent }

/* Data e formato da imersão, logo antes do H1. */
function DataEvento({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'inline-flex flex-col gap-2 rounded-2xl border border-menta/20 bg-abismo/85 px-4 py-3',
        'font-sans text-[12px] leading-none font-semibold tracking-[0.16em] text-marfim uppercase',
        className,
      )}
    >
      <span className="flex items-center gap-2.5">
        <TbCalendarEvent aria-hidden className="size-4 text-menta" />
        {EVENTO.dataLinha}
      </span>
      <span className="flex items-center gap-2.5">
        <TbBroadcast aria-hidden className="size-4 text-menta" />
        {EVENTO.formato}
      </span>
    </div>
  )
}

export function Hero({ content }: Props) {
  const reduce = useReducedMotion()
  const { hero, origem } = content

  /* Entrada: a foto assenta (1.05 → 1) enquanto aparece; o título sobe linha
     a linha; o resto vem em seguida, na ordem de leitura. */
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
      {/* Fundo: o degradê do KV, mais escuro em cima para a foto (fundo preto)
          se fundir, e a faixa de linhas do símbolo subindo da base. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,var(--color-abismo)_0%,var(--color-abismo)_38%,var(--color-floresta)_72%,var(--color-esmeralda)_100%)]"
      />
      <img
        aria-hidden
        alt=""
        src={asset('assets/pattern/faixa-linhas_1920x600_menta.svg')}
        className="absolute inset-x-0 bottom-0 -z-10 h-[38%] w-full object-cover object-bottom opacity-30 [mask-image:linear-gradient(to_top,#000_10%,transparent)]"
      />

      <div className="container-site relative lg:static lg:grid lg:min-h-[100svh] lg:grid-cols-12 lg:items-center lg:gap-8">
        {/* Foto: no mobile em cima, sangrando até as bordas; no desktop ocupa a
            metade esquerda e encosta no texto. O fundo preto da foto some no
            degradê (mix-blend lighten), então ela não tem retângulo. */}
        <img
          src={asset('assets/logo/logo-horizontal_negativa.svg')}
          alt="O Melhor Ano da Sua Vida"
          width={1007}
          height={241}
          className="relative z-10 w-[156px] pt-6 lg:hidden"
        />
        <div className="relative -mx-6 h-[min(60svh,520px)] md:-mx-10 lg:absolute lg:inset-y-0 lg:left-0 lg:mx-0 lg:h-auto lg:w-[50%]">
          <motion.img
            src={asset(FOTOS.hero.src)}
            alt={FOTOS.hero.alt}
            width={FOTOS.hero.w}
            height={FOTOS.hero.h}
            fetchPriority="high"
            className="photo-fade absolute inset-0 h-full w-full object-cover object-[50%_10%] mix-blend-lighten lg:object-[65%_bottom] xl:top-auto xl:h-[94%] xl:object-contain xl:object-right-bottom"
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, scale: 1.05 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 1, ease: EASE },
                })}
          />
        </div>

        <div className="relative z-10 -mt-24 pb-14 md:-mt-32 lg:col-span-6 lg:col-start-7 lg:mt-0 lg:py-10">
          <motion.img
            src={asset('assets/logo/logo-horizontal_negativa.svg')}
            alt="O Melhor Ano da Sua Vida"
            width={1007}
            height={241}
            className="mb-6 hidden w-[200px] lg:block"
            {...rise(0.05, 12)}
          />

          <motion.div {...rise(0.1, 14)}>
            <DataEvento className="mb-5" />
          </motion.div>

          {/* As linhas da copy correm como um texto só: forçar uma quebra por
              linha virava 6 linhas no celular. */}
          <motion.h1
            className="font-display text-[clamp(2.1rem,1.35rem+2.4vw,3rem)] leading-[1.05] font-semibold tracking-[-0.025em] text-balance text-marfim"
            {...rise(0.15, 28)}
          >
            <Rich text={hero.h1.join(' ')} />
          </motion.h1>

          <motion.p
            className="mt-5 max-w-[34rem] text-[17px] leading-relaxed text-marfim/75 text-pretty md:text-lg"
            {...rise(0.4)}
          >
            <Rich text={hero.sub} strongClass="text-marfim" />
          </motion.p>

          <motion.div className="mt-7 max-w-[34rem]" {...rise(0.5)}>
            <LeadForm origem={origem} titulo={hero.formTitulo} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
