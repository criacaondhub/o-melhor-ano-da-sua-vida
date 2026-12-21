/* Os UTMs são guardados no localStorage pelo /utm.js do site principal (mesmo
   domínio), na primeira visita. Aqui só lemos de lá. */
export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
export type Utms = Partial<Record<(typeof UTM_KEYS)[number], string>>

export function lerUtms(): Utms {
  const out: Utms = {}
  const url = new URLSearchParams(window.location.search)
  for (const key of UTM_KEYS) {
    let valor: string | null = url.get(key)
    if (!valor) {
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
