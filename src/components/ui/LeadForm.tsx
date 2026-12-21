import { useState, type FormEvent } from 'react'
import { TbLock } from 'react-icons/tb'
import { CONFIG, FORM, type Origem } from '@/config/content'
import { CtaButton } from '@/components/ui/CtaButton'
import { lerUtms } from '@/lib/utm'
import { gravarSessao, lerSessao, novoId } from '@/lib/sessao'
import { cn } from '@/lib/utils'

/** (xx) xxxxx-xxxx enquanto digita; só Brasil. */
function mascaraWhatsapp(valor: string) {
  const d = valor.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

type Props = {
  origem: Origem
  titulo: string
  className?: string
}

const campo =
  'h-14 w-full min-w-0 rounded-full border border-marfim/15 bg-abismo/60 px-6 text-base text-marfim placeholder:text-marfim/50 ' +
  'transition-colors duration-200 hover:border-marfim/30 focus:border-menta focus:outline-none aria-invalid:border-dourado'

export function LeadForm({ origem, titulo, className }: Props) {
  const [nome, setNome] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [erro, setErro] = useState<{ campo?: 'nome' | 'whatsapp'; msg: string } | null>(null)
  const [enviando, setEnviando] = useState(false)

  async function enviar(e: FormEvent) {
    e.preventDefault()
    const nomeLimpo = nome.trim().replace(/\s+/g, ' ')
    const digitos = whatsapp.replace(/\D/g, '')
    if (nomeLimpo.length < 3) return setErro({ campo: 'nome', msg: FORM.erros.nome })
    if (digitos.length < 10 || digitos.length > 11) return setErro({ campo: 'whatsapp', msg: FORM.erros.whatsapp })

    setErro(null)
    setEnviando(true)
    const sessao = lerSessao()
    const id = sessao?.id ?? novoId()
    try {
      const res = await fetch(CONFIG.API_INSCRICAO, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessao: id, nome: nomeLimpo, whatsapp, origem, ...lerUtms() }),
      })
      if (!res.ok) throw new Error(String(res.status))
      gravarSessao({ id, origem, nome: nomeLimpo })
      window.location.href = `${CONFIG.OBRIGADO_URL}?origem=${origem}`
    } catch {
      setErro({ msg: FORM.erros.envio })
      setEnviando(false)
    }
  }

  return (
    <form
      id="inscricao"
      onSubmit={enviar}
      noValidate
      className={cn('scroll-mt-6 rounded-[28px] border border-marfim/10 bg-floresta/70 p-5 sm:p-7 lg:p-6', className)}
    >
      <p className="mb-4 font-sans text-[15px] leading-snug font-medium text-marfim/90 text-pretty">{titulo}</p>

      <div className="flex flex-col gap-3">
        <label className="sr-only" htmlFor={`nome-${origem}`}>
          {FORM.nomePlaceholder}
        </label>
        <input
          id={`nome-${origem}`}
          name="nome"
          autoComplete="name"
          placeholder={FORM.nomePlaceholder}
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          aria-invalid={erro?.campo === 'nome' || undefined}
          className={campo}
        />

        <label className="sr-only" htmlFor={`whats-${origem}`}>
          {FORM.whatsappPlaceholder}
        </label>
        <div className="relative">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-6 flex items-center font-sans text-base font-medium text-menta"
          >
            {FORM.ddi}
          </span>
          <input
            id={`whats-${origem}`}
            name="whatsapp"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder={FORM.whatsappPlaceholder}
            value={whatsapp}
            onChange={(e) => setWhatsapp(mascaraWhatsapp(e.target.value))}
            aria-invalid={erro?.campo === 'whatsapp' || undefined}
            className={cn(campo, 'pl-[4.25rem] tabular-nums')}
          />
        </div>

        <CtaButton type="submit" disabled={enviando} className="mt-1 sm:w-full">
          {enviando ? FORM.enviando : FORM.botao}
        </CtaButton>
      </div>

      <p role="alert" aria-live="polite" className={cn('text-sm text-dourado', erro ? 'mt-3' : 'sr-only')}>
        {erro?.msg}
      </p>

      <p className="mt-4 flex items-start gap-2 text-[13px] leading-snug text-marfim/60">
        <TbLock aria-hidden className="mt-px size-4 shrink-0 text-menta/80" />
        {FORM.micro}
      </p>
    </form>
  )
}
