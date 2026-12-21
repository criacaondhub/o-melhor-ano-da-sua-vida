import { Fragment, useCallback, useEffect, useState, type FormEvent } from 'react'
import { TbDownload, TbLogout, TbRefresh } from 'react-icons/tb'
import { asset, cn } from '@/lib/utils'

/* Painel interno (/obrigado/painel): inscrições e check-in das três LPs.
   Interface clara de ferramenta, com as fontes e cores da marca. O login é
   o da API do site (cookie próprio deste painel). */

const API = '/api/o-melhor-ano/painel'
const PAINEL = 'o-melhor-ano'

type Totais = { inscritos: number; iniciaram: number; concluiram: number }
type Dados = {
  totais: Totais
  porOrigem: { origem: string; rotulo: string; inscritos: number; concluiram: number }[]
  funil: { id: string; titulo: string; respostas: number }[]
  distribuicao: { id: string; titulo: string; opcoes: { resposta: string; n: number }[] }[]
  utms: { sources: string[] | null; campaigns: string[] | null }
}
type Linha = {
  id: string
  criado_em: string
  inscrito_em: string | null
  origem: string
  nome: string | null
  whatsapp: string | null
  respostas: Record<string, string>
  checkin_etapa: number
  checkin_concluido_em: string | null
  utm_source: string | null
  utm_medium: string | null
  utm_campaign: string | null
}
type Filtros = { origem: string; de: string; ate: string; utm_source: string; utm_campaign: string }

const DATA = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo' })
const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : '–')
const query = (f: Filtros) => new URLSearchParams(Object.entries(f).filter(([, v]) => v)).toString()

function Login({ onEntrar }: { onEntrar: () => void }) {
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function entrar(e: FormEvent) {
    e.preventDefault()
    setEnviando(true)
    setErro('')
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario, senha, painel: PAINEL }),
    }).catch(() => null)
    setEnviando(false)
    if (res?.ok) return onEntrar()
    setErro(
      res?.status === 429
        ? 'Muitas tentativas. Espere 15 minutos e tente de novo.'
        : res?.status === 503
          ? 'O login deste painel ainda não foi configurado no servidor.'
          : 'Usuário ou senha incorretos.',
    )
  }

  return (
    <main className="grid min-h-svh place-items-center bg-[#f2f3ef] px-6 text-abismo">
      <form onSubmit={entrar} className="w-full max-w-[24rem] rounded-3xl border border-abismo/8 bg-white p-8">
        <img src={asset('assets/logo/logo-horizontal_positiva.svg')} alt="O Melhor Ano da Sua Vida" className="mx-auto w-[170px]" />
        <h1 className="mt-6 text-center font-display text-xl font-semibold">Painel de inscrições</h1>
        <label className="mt-6 block text-[13px] font-semibold" htmlFor="usuario">
          Usuário
        </label>
        <input
          id="usuario"
          autoComplete="username"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          className="mt-1.5 h-12 w-full rounded-xl border border-abismo/15 px-4 text-base focus:border-esmeralda focus:outline-none"
        />
        <label className="mt-4 block text-[13px] font-semibold" htmlFor="senha">
          Senha
        </label>
        <input
          id="senha"
          type="password"
          autoComplete="current-password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="mt-1.5 h-12 w-full rounded-xl border border-abismo/15 px-4 text-base focus:border-esmeralda focus:outline-none"
        />
        {erro && <p className="mt-3 text-sm text-[#a33b1f]">{erro}</p>}
        <button
          type="submit"
          disabled={enviando || !usuario || !senha}
          className="mt-6 h-12 w-full rounded-full bg-esmeralda font-semibold text-marfim transition-colors hover:bg-floresta disabled:opacity-50"
        >
          {enviando ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
    </main>
  )
}

function Cartao({ titulo, children, className }: { titulo?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn('rounded-2xl border border-abismo/8 bg-white p-5 md:p-6', className)}>
      {titulo && <h2 className="mb-4 font-display text-[17px] font-semibold">{titulo}</h2>}
      {children}
    </section>
  )
}

function Barras({ itens, total }: { itens: { rotulo: string; n: number }[]; total: number }) {
  const max = Math.max(1, ...itens.map((i) => i.n))
  return (
    <ul className="flex flex-col gap-2.5">
      {itens.map((item) => (
        <li key={item.rotulo}>
          <div className="mb-1 flex justify-between gap-3 text-[13px]">
            <span className="text-abismo">{item.rotulo}</span>
            <span className="shrink-0 font-semibold tabular-nums">
              {item.n} <span className="font-normal text-esmeralda">· {pct(item.n, total)}</span>
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-[#e9ece6]">
            <div className="h-full rounded-full bg-esmeralda" style={{ width: `${(item.n / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  )
}

function Dashboard({ onSair }: { onSair: () => void }) {
  const [filtros, setFiltros] = useState<Filtros>({ origem: '', de: '', ate: '', utm_source: '', utm_campaign: '' })
  const [dados, setDados] = useState<Dados | null>(null)
  const [linhas, setLinhas] = useState<Linha[]>([])
  const [total, setTotal] = useState(0)
  const [aberta, setAberta] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(true)

  const carregar = useCallback(async () => {
    setCarregando(true)
    const q = query(filtros)
    const [d, l] = await Promise.all([fetch(`${API}/dados?${q}`), fetch(`${API}/leads?${q}`)])
    if (d.status === 401 || l.status === 401) return onSair()
    const dj = (await d.json()) as Dados
    const lj = (await l.json()) as { linhas: Linha[]; total: number }
    setDados(dj)
    setLinhas(lj.linhas)
    setTotal(lj.total)
    setCarregando(false)
  }, [filtros, onSair])

  useEffect(() => {
    void carregar()
  }, [carregar])

  async function sair() {
    await fetch(`/api/logout?painel=${PAINEL}`, { method: 'POST' }).catch(() => {})
    onSair()
  }

  const set = (k: keyof Filtros) => (e: { target: { value: string } }) => setFiltros((f) => ({ ...f, [k]: e.target.value }))
  const campo = 'h-10 rounded-xl border border-abismo/15 bg-white px-3 text-sm focus:border-esmeralda focus:outline-none'
  const t = dados?.totais

  return (
    <div className="min-h-svh bg-[#f2f3ef] text-abismo">
      <header className="border-b border-abismo/8 bg-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-4 md:px-8">
          <div className="flex items-center gap-4">
            <img src={asset('assets/logo/logo-horizontal_positiva.svg')} alt="O Melhor Ano da Sua Vida" className="w-[140px]" />
            <span className="hidden text-sm font-semibold text-esmeralda sm:inline">Painel de inscrições</span>
          </div>
          <button type="button" onClick={sair} className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 text-sm font-semibold hover:bg-[#eef0ea]">
            <TbLogout className="size-4" /> Sair
          </button>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1280px] flex-col gap-5 px-5 py-6 md:px-8">
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex flex-col gap-1 text-[12px] font-semibold">
            Página
            <select value={filtros.origem} onChange={set('origem')} className={campo}>
              <option value="">Todas</option>
              <option value="metas">/metas</option>
              <option value="prosperidade">/prosperidade</option>
              <option value="saude">/saude</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 text-[12px] font-semibold">
            De
            <input type="date" value={filtros.de} onChange={set('de')} className={campo} />
          </label>
          <label className="flex flex-col gap-1 text-[12px] font-semibold">
            Até
            <input type="date" value={filtros.ate} onChange={set('ate')} className={campo} />
          </label>
          <label className="flex flex-col gap-1 text-[12px] font-semibold">
            UTM source
            <select value={filtros.utm_source} onChange={set('utm_source')} className={campo}>
              <option value="">Todas</option>
              <option value="__vazio__">(sem UTM)</option>
              {(dados?.utms.sources ?? []).map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-[12px] font-semibold">
            UTM campaign
            <select value={filtros.utm_campaign} onChange={set('utm_campaign')} className={cn(campo, 'max-w-[14rem]')}>
              <option value="">Todas</option>
              <option value="__vazio__">(sem UTM)</option>
              {(dados?.utms.campaigns ?? []).map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={() => void carregar()} className="inline-flex h-10 items-center gap-2 rounded-full border border-abismo/15 bg-white px-4 text-sm font-semibold hover:border-esmeralda">
              <TbRefresh className={cn('size-4', carregando && 'animate-spin')} /> Atualizar
            </button>
            <a href={`${API}/leads.csv?${query(filtros)}`} className="inline-flex h-10 items-center gap-2 rounded-full bg-esmeralda px-4 text-sm font-semibold text-marfim hover:bg-floresta">
              <TbDownload className="size-4" /> CSV
            </a>
          </div>
        </div>

        {t && (
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { rotulo: 'Inscritos', valor: t.inscritos, extra: 'Preencheram o formulário da LP' },
              { rotulo: 'Começaram o check-in', valor: t.iniciaram, extra: `${pct(t.iniciaram, t.inscritos)} dos inscritos` },
              { rotulo: 'Concluíram o check-in', valor: t.concluiram, extra: `${pct(t.concluiram, t.inscritos)} dos inscritos` },
            ].map((k) => (
              <Cartao key={k.rotulo}>
                <p className="text-[13px] font-semibold text-esmeralda">{k.rotulo}</p>
                <p className="mt-2 font-numeric text-4xl font-light tabular-nums">{k.valor}</p>
                <p className="mt-1 text-[13px]">{k.extra}</p>
              </Cartao>
            ))}
          </div>
        )}

        {dados && (
          <div className="grid gap-5 lg:grid-cols-2">
            <Cartao titulo="Por página">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[12px] text-esmeralda">
                    <th className="pb-2 font-semibold">Página</th>
                    <th className="pb-2 text-right font-semibold">Inscritos</th>
                    <th className="pb-2 text-right font-semibold">Check-in completo</th>
                    <th className="pb-2 text-right font-semibold">Taxa</th>
                  </tr>
                </thead>
                <tbody>
                  {dados.porOrigem.map((o) => (
                    <tr key={o.origem} className="border-t border-abismo/8">
                      <td className="py-2.5">
                        <span className="font-semibold">/{o.origem}</span>
                      </td>
                      <td className="py-2.5 text-right tabular-nums">{o.inscritos}</td>
                      <td className="py-2.5 text-right tabular-nums">{o.concluiram}</td>
                      <td className="py-2.5 text-right tabular-nums">{pct(o.concluiram, o.inscritos)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Cartao>
            <Cartao titulo="Check-in: quantos responderam cada pergunta">
              <Barras
                itens={dados.funil.map((f, i) => ({ rotulo: `${i + 1}. ${f.titulo}`, n: f.respostas }))}
                total={dados.funil[0]?.respostas || 0}
              />
            </Cartao>
          </div>
        )}

        {dados && (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {dados.distribuicao.map((d) => {
              const soma = d.opcoes.reduce((a, o) => a + o.n, 0)
              return (
                <Cartao key={d.id} titulo={d.titulo}>
                  {soma ? (
                    <Barras itens={d.opcoes.map((o) => ({ rotulo: o.resposta, n: o.n }))} total={soma} />
                  ) : (
                    <p className="text-sm">Ainda sem respostas.</p>
                  )}
                </Cartao>
              )
            })}
          </div>
        )}

        <Cartao titulo={`Pessoas (${total}${total > linhas.length ? `, mostrando ${linhas.length}` : ''})`}>
          <div className="-mx-5 overflow-x-auto md:-mx-6">
            <table className="w-full min-w-[1040px] text-sm">
              <thead>
                <tr className="text-left text-[12px] text-esmeralda">
                  {['Data', 'Página', 'Nome', 'WhatsApp', 'Check-in', 'UTM source', 'UTM medium', 'UTM campaign', ''].map((h) => (
                    <th key={h} className="px-5 pb-2 font-semibold whitespace-nowrap md:px-6">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {linhas.map((l) => (
                  <Fragment key={l.id}>
                    <tr className="border-t border-abismo/8">
                      <td className="px-5 py-2.5 whitespace-nowrap tabular-nums md:px-6">{DATA.format(new Date(l.criado_em))}</td>
                      <td className="px-5 py-2.5 font-semibold md:px-6">/{l.origem}</td>
                      <td className="px-5 py-2.5 font-semibold whitespace-nowrap md:px-6">{l.nome ?? <span className="font-normal">(sem inscrição)</span>}</td>
                      <td className="px-5 py-2.5 whitespace-nowrap tabular-nums md:px-6">{l.whatsapp ?? '–'}</td>
                      <td className="px-5 py-2.5 md:px-6">
                        {l.checkin_concluido_em ? (
                          <span className="rounded-full bg-menta/40 px-2.5 py-1 text-[12px] font-semibold">Concluído</span>
                        ) : (
                          <span className="tabular-nums">{l.checkin_etapa}/10</span>
                        )}
                      </td>
                      <td className="px-5 py-2.5 md:px-6">{l.utm_source ?? '–'}</td>
                      <td className="px-5 py-2.5 md:px-6">{l.utm_medium ?? '–'}</td>
                      <td className="max-w-[14rem] truncate px-5 py-2.5 md:px-6" title={l.utm_campaign ?? undefined}>
                        {l.utm_campaign ?? '–'}
                      </td>
                      <td className="px-5 py-2.5 text-right md:px-6">
                        {Object.keys(l.respostas).length > 0 && (
                          <button
                            type="button"
                            onClick={() => setAberta((a) => (a === l.id ? null : l.id))}
                            className="text-[13px] font-semibold text-esmeralda underline underline-offset-4"
                          >
                            {aberta === l.id ? 'Fechar' : 'Respostas'}
                          </button>
                        )}
                      </td>
                    </tr>
                    {aberta === l.id && (
                      <tr className="bg-[#f7f8f5]">
                        <td colSpan={9} className="px-5 py-4 md:px-6">
                          <dl className="grid gap-x-8 gap-y-2 text-[13px] md:grid-cols-2">
                            {(dados?.funil ?? []).map((p) =>
                              l.respostas[p.id] ? (
                                <div key={p.id}>
                                  <dt className="font-semibold text-esmeralda">{p.titulo}</dt>
                                  <dd>{l.respostas[p.id]}</dd>
                                </div>
                              ) : null,
                            )}
                          </dl>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
                {!linhas.length && (
                  <tr>
                    <td colSpan={9} className="px-5 py-8 text-center md:px-6">
                      Nenhuma inscrição com esses filtros.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Cartao>
      </main>
    </div>
  )
}

export function Painel() {
  const [estado, setEstado] = useState<'verificando' | 'fora' | 'dentro'>('verificando')

  useEffect(() => {
    fetch(`/api/session?painel=${PAINEL}`)
      .then((r) => setEstado(r.ok ? 'dentro' : 'fora'))
      .catch(() => setEstado('fora'))
  }, [])

  const sair = useCallback(() => setEstado('fora'), [])

  if (estado === 'verificando') return <main className="min-h-svh bg-[#f2f3ef]" />
  if (estado === 'fora') return <Login onEntrar={() => setEstado('dentro')} />
  return <Dashboard onSair={sair} />
}
