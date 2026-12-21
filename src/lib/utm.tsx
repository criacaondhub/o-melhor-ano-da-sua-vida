/* Os UTMs vêm da URL ou do localStorage (o /utm.js do site principal, mesmo
   domínio, guarda lá na primeira visita). Os formulários os levam em campos
   ocultos (<input type="hidden">), e a LP repassa para o /obrigado na URL. */
export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
export type UtmKey = (typeof UTM_KEYS)[number]
export type Utms = Partial<Record<UtmKey, string>>

export function lerUtms(): Utms {
  const out: Utms = {}
  const url = new URLSearchParams(window.location.search)
  for (const key of UTM_KEYS) {
    let valor: string | null = url.get(key)
    if (valor) {
      try {
        localStorage.setItem(key, valor)
      } catch {
        /* sem storage: segue com o da URL */
      }
    } else {
      try {
        valor = localStorage.getItem(key)
      } catch {
        valor = null
      }
    }
    if (valor) out[key] = valor.slice(0, 200)
  }
  return out
}

/** Lê os campos ocultos de UTM de um formulário. */
export function utmsDoForm(form: HTMLFormElement): Utms {
  const dados = new FormData(form)
  const out: Utms = {}
  for (const key of UTM_KEYS) {
    const v = String(dados.get(key) ?? '').trim()
    if (v) out[key] = v.slice(0, 200)
  }
  return out
}

/** Campos ocultos com os UTMs (vazios quando não há). */
export function CamposUtm({ utms }: { utms: Utms }) {
  return UTM_KEYS.map((key) => <input key={key} type="hidden" name={key} value={utms[key] ?? ''} />)
}
