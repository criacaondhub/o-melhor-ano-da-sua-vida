import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { TbPlus } from 'react-icons/tb'
import type { LandingContent } from '@/config/content'
import { Reveal } from '@/components/ui/Reveal'
import { Rich } from '@/components/ui/Rich'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { cn, EASE } from '@/lib/utils'

function Item({ q, a }: { q: string; a: string }) {
  const [aberto, setAberto] = useState(false)
  const reduce = useReducedMotion()
  const id = useId()
  return (
    <div className="border-b border-marfim/12">
      <h3>
        <button
          type="button"
          aria-expanded={aberto}
          aria-controls={id}
          onClick={() => setAberto((v) => !v)}
          className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-semibold text-marfim transition-colors hover:text-menta md:text-xl"
        >
          {q}
          <TbPlus
            aria-hidden
            className={cn('size-6 shrink-0 text-menta transition-transform duration-300', aberto && 'rotate-45')}
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {aberto && (
          <motion.div
            id={id}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[17px] leading-relaxed text-balance text-marfim">
              <Rich text={a} strongClass="text-menta font-semibold" />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Faq({ content }: { content: LandingContent }) {
  return (
    <section className="section-y bg-floresta">
      <div className="container-site">
        <Reveal>
          <SectionTitle>Perguntas frequentes</SectionTitle>
        </Reveal>
        <Reveal delay={0.06} className="mx-auto mt-10 max-w-[48rem] border-t border-marfim/12 md:mt-14">
          {content.faq.map((item) => (
            <Item key={item.q} {...item} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
