import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { TbArrowLeft, TbBrandWhatsapp, TbChevronDown, TbCircleCheck, TbLock } from 'react-icons/tb'
import { CHECKIN, CONFIG, LANDINGS, type Origem, type Pergunta } from '@/config/content'
import { CtaButton } from '@/components/ui/CtaButton'
import { CamposUtm } from '@/components/ui/CamposUtm'
import { lerUtms, utmsDoForm } from '@/lib/utm'
import { gravarSessao, lerSessao, novoId } from '@/lib/sessao'
import { asset, cn, EASE } from '@/lib/utils'

const PERGUNTAS = CHECKIN.perguntas as readonly Pergunta[]
const CHAVE_RESPOSTAS = 'oma_checkin'

type Respostas = Record<string, string>

function lerRespostas(): Respostas {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_RESPOSTAS) ?? '{}') as Respostas
  } catch {
    return {}
  }
}

/* O link do grupo ainda pode ser a pendência [[LINK DO GRUPO]]. */
const grupoUrl = /^https?:\/\//.test(CONFIG.GRUPO_VIP_URL) ? CONFIG.GRUPO_VIP_URL : null

export function Checkin() {
  const reduce = useReducedMotion()

  /* Sessão da inscrição (mesmo navegador) ou uma nova, para quem chegou direto. */
  const sessao = useMemo(() => {
    const atual = lerSessao()
    const params = new URLSearchParams(window.location.search)
    const daUrl = params.get('origem')
    const origem: Origem =
      daUrl && daUrl in LANDINGS ? (daUrl as Origem) : (atual?.origem ?? 'metas')
    const s = { id: atual?.id ?? novoId(), origem, nome: atual?.nome }
    gravarSessao(s)
    return s
  }, [])
  /* Página de origem e UTMs chegam pela URL (a LP repassa) e ficam nos campos
     ocultos do formulário; cada resposta é enviada com eles. */
  const [utms] = useState(lerUtms)
  const formRef = useRef<HTMLFormElement>(null)

  const [respostas, setRespostas] = useState<Respostas>(lerRespostas)
  /* Continua de onde parou: a primeira pergunta ainda sem resposta. */
  const [indice, setIndice] = useState(() => {
    const r = lerRespostas()
    const i = PERGUNTAS.findIndex((p) => !r[p.id])
    return i === -1 ? PERGUNTAS.length : i
  })
  const [direcao, setDirecao] = useState(1)
  const concluido = indice >= PERGUNTAS.length

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_RESPOSTAS, JSON.stringify(respostas))
    } catch {
      /* sem storage: segue sem retomar */
    }
  }, [respostas])

  /* Fim do check-in: leva para o grupo sozinho depois de alguns segundos. */
  useEffect(() => {
    if (!concluido || !grupoUrl) return
    const t = window.setTimeout(() => window.location.assign(grupoUrl), 4000)
    return () => window.clearTimeout(t)
  }, [concluido])

  const pergunta = PERGUNTAS[Math.min(indice, PERGUNTAS.length - 1)]
  const valor = respostas[pergunta.id] ?? ''
  const valido = pergunta.tipo === 'texto' ? valor.trim().length >= pergunta.minimo : Boolean(valor)
  const progresso = Math.round((Math.min(indice, PERGUNTAS.length) / PERGUNTAS.length) * 100)

  /* Cada resposta vai para o banco ao clicar em Continuar, antes da próxima
     pergunta (quem abandona no meio fica com o que respondeu). keepalive:
     não se perde se a pessoa fechar a aba logo em seguida. */
  function salvar(p: Pergunta, resposta: string) {
    const ocultos = formRef.current ? utmsDoForm(formRef.current) : utms
    void fetch(CONFIG.API_CHECKIN, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({ sessao: sessao.id, origem: sessao.origem, pergunta: p.id, resposta, ...ocultos }),
    }).catch(() => {})
  }

  function avancar() {
    const limpa = valor.trim()
    if (!valido) return
    salvar(pergunta, limpa)
    setDirecao(1)
    setIndice((i) => i + 1)
  }

  function escolher(opcao: string) {
    setRespostas((r) => ({ ...r, [pergunta.id]: opcao }))
  }

  function voltar() {
    setDirecao(-1)
    setIndice((i) => Math.max(0, i - 1))
  }

  const slide = reduce
    ? {}
    : {
        initial: { opacity: 0, x: 24 * direcao },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -24 * direcao },
        transition: { duration: 0.35, ease: EASE },
      }

  /* Tudo cabe numa tela, sem rolagem: as distâncias acompanham a altura da
     tela (svh) e, em telas baixas, o subtítulo e o aviso somem. */
  const baixa = '[@media(max-height:720px)]:hidden'
  const muitoBaixa = '[@media(max-height:680px)]:hidden'

  return (
    <main className="grain relative min-h-svh overflow-x-hidden bg-abismo">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,var(--color-abismo)_0%,var(--color-floresta)_70%,var(--color-esmeralda)_100%)]"
      />

      <form
        ref={formRef}
        noValidate
        onSubmit={(e) => {
          e.preventDefault()
          avancar()
        }}
        className="mx-auto flex min-h-svh w-full max-w-[36rem] flex-col px-5 pt-[max(1.25rem,3.5svh)] pb-[max(1rem,3svh)]"
      >
        {/* Campos ocultos: sessão, página de origem (slug) e UTMs, vindos da LP. */}
        <input type="hidden" name="sessao" value={sessao.id} />
        <input type="hidden" name="origem" value={sessao.origem} />
        <CamposUtm utms={utms} />

        <img
          src={asset('assets/logo/logo-horizontal_negativa.svg')}
          alt="O Melhor Ano da Sua Vida"
          width={1007}
          height={241}
          className="mx-auto w-[124px] md:w-[150px]"
        />

        {!concluido ? (
          <>
            <header className="mt-[3.5svh] text-center">
              <p className={cn('font-sans text-[11px] font-semibold tracking-[0.2em] text-menta uppercase md:text-[12px]', muitoBaixa)}>{CHECKIN.label}</p>
              <h1 className="mt-2 font-display text-[clamp(1.65rem,1.3rem+1.6vw,2.4rem)] leading-[1.05] font-semibold tracking-[-0.02em] text-marfim">
                {CHECKIN.titulo}
              </h1>
              <p className={cn('mx-auto mt-2 max-w-[28rem] text-[15px] leading-snug text-marfim md:text-base', baixa)}>{CHECKIN.sub}</p>
            </header>

            {/* Progresso: uma barra por pergunta, como as linhas do símbolo. */}
            <div className="mt-[3.5svh] [@media(max-height:680px)]:mt-[2.5svh]">
              <div className="mb-2 flex items-center justify-between text-[12px] font-semibold text-nevoa md:text-[13px]">
                <span>
                  Pergunta {indice + 1} de {PERGUNTAS.length}
                </span>
                <span className="tabular-nums">{progresso}%</span>
              </div>
              <div className="grid grid-cols-10 gap-1.5" aria-hidden>
                {PERGUNTAS.map((p, i) => (
                  <span
                    key={p.id}
                    className={cn(
                      'h-1.5 rounded-full transition-colors duration-500',
                      i < indice ? 'bg-menta' : i === indice ? 'bg-menta/45' : 'bg-marfim/12',
                    )}
                  />
                ))}
              </div>
            </div>

            <div className="relative mt-[3svh] flex-1 [@media(max-height:680px)]:mt-[2.5svh]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.section key={pergunta.id} aria-labelledby={`q-${pergunta.id}`} {...slide}>
                  <h2
                    id={`q-${pergunta.id}`}
                    className="text-center font-display text-[clamp(1.2rem,1.05rem+0.7vw,1.55rem)] leading-snug font-semibold text-balance text-marfim"
                  >
                    {pergunta.q}
                  </h2>

                  <div className="mt-[2.5svh]">
                    {pergunta.tipo === 'opcao' && (
                      <div role="radiogroup" aria-labelledby={`q-${pergunta.id}`} className="flex flex-col gap-2 [@media(max-height:680px)]:gap-1.5">
                        {pergunta.opcoes.map((opcao) => {
                          const marcada = valor === opcao
                          return (
                            <button
                              key={opcao}
                              type="button"
                              role="radio"
                              aria-checked={marcada}
                              onClick={() => escolher(opcao)}
                              className={cn(
                                'flex min-h-[clamp(38px,5.6svh,50px)] w-full items-center justify-between gap-4 rounded-xl border px-4 py-2 text-left text-balance text-[15px] leading-snug font-medium transition-colors duration-200 md:px-5 md:text-base',
                                marcada
                                  ? 'border-menta bg-menta text-abismo'
                                  : 'border-marfim/18 bg-abismo/55 text-marfim hover:border-menta/60',
                              )}
                            >
                              {opcao}
                              <TbCircleCheck
                                aria-hidden
                                className={cn('size-5 shrink-0 transition-opacity', marcada ? 'opacity-100' : 'opacity-0')}
                              />
                            </button>
                          )
                        })}
                      </div>
                    )}

                    {pergunta.tipo === 'lista' && (
                      <div className="relative">
                        <label htmlFor="estado" className="sr-only">
                          {pergunta.placeholder}
                        </label>
                        <select
                          id="estado"
                          value={valor}
                          onChange={(e) => escolher(e.target.value)}
                          className={cn(
                            'h-[52px] w-full appearance-none rounded-xl border border-marfim/18 bg-abismo/55 px-4 pr-12 text-base font-medium focus:border-menta focus:outline-none md:px-5',
                            valor ? 'text-marfim' : 'text-nevoa',
                          )}
                        >
                          <option value="">{pergunta.placeholder}</option>
                          {pergunta.opcoes.map((o) => (
                            <option key={o} value={o} className="bg-abismo text-marfim">
                              {o}
                            </option>
                          ))}
                        </select>
                        <TbChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-5 size-5 -translate-y-1/2 text-menta" />
                      </div>
                    )}

                    {pergunta.tipo === 'texto' && (
                      <>
                        <label htmlFor="pergunta-cafe" className="sr-only">
                          {pergunta.placeholder}
                        </label>
                        <textarea
                          id="pergunta-cafe"
                          rows={4}
                          maxLength={500}
                          value={valor}
                          placeholder={pergunta.placeholder}
                          onChange={(e) => escolher(e.target.value)}
                          className="w-full resize-none rounded-xl border border-marfim/18 bg-abismo/55 px-4 py-3 text-base leading-relaxed text-marfim placeholder:text-nevoa/70 focus:border-menta focus:outline-none md:px-5"
                        />
                      </>
                    )}
                  </div>
                </motion.section>
              </AnimatePresence>
            </div>

            <div className="mt-[3svh]">
              <div className="flex items-center gap-3">
                {indice > 0 && (
                  <button
                    type="button"
                    onClick={voltar}
                    aria-label={CHECKIN.voltar}
                    className="grid size-[52px] shrink-0 place-items-center rounded-full border border-marfim/20 text-marfim transition-colors hover:border-menta hover:text-menta"
                  >
                    <TbArrowLeft aria-hidden className="size-5" />
                  </button>
                )}
                <CtaButton type="submit" disabled={!valido} className="min-h-[52px] flex-1 py-3 disabled:cursor-not-allowed disabled:opacity-40 sm:w-full">
                  {indice === PERGUNTAS.length - 1 ? CHECKIN.concluir : CHECKIN.continuar}
                </CtaButton>
              </div>
              <p className={cn('mt-3 flex items-center justify-center gap-2 text-[12px] text-nevoa md:text-[13px]', baixa)}>
                <TbLock aria-hidden className="size-4 text-menta" />
                {CHECKIN.micro}
              </p>
            </div>
          </>
        ) : (
          <motion.section
            className="my-auto text-center"
            {...(reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE } })}
          >
            <div className="grid grid-cols-10 gap-1.5" aria-hidden>
              {PERGUNTAS.map((p) => (
                <span key={p.id} className="h-1.5 rounded-full bg-menta" />
              ))}
            </div>
            <p className="mt-10 font-sans text-[12px] font-semibold tracking-[0.2em] text-menta uppercase">{CHECKIN.final.label}</p>
            <h1 className="mx-auto mt-4 max-w-[34rem] font-display text-[clamp(1.6rem,1.2rem+1.8vw,2.3rem)] leading-[1.12] font-semibold text-balance text-marfim">
              {CHECKIN.final.titulo}
            </h1>
            <a
              href={grupoUrl ?? undefined}
              aria-disabled={!grupoUrl}
              className={cn(
                'group mx-auto mt-9 inline-flex min-h-14 w-full max-w-[26rem] items-center justify-center gap-3 rounded-full bg-menta px-7 py-4 font-sans text-[15px] font-semibold tracking-[0.04em] text-abismo uppercase transition-colors hover:bg-nevoa',
                !grupoUrl && 'pendente pointer-events-none',
              )}
            >
              <TbBrandWhatsapp aria-hidden className="size-5" />
              {CHECKIN.final.botao}
            </a>
            <p className="mx-auto mt-4 max-w-[26rem] text-[13px] leading-snug text-nevoa">
              {grupoUrl ? CHECKIN.final.micro : 'Link do Grupo VIP pendente ([LINK DO GRUPO] no content.ts).'}
            </p>
          </motion.section>
        )}
      </form>
    </main>
  )
}
