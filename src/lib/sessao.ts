import type { Origem } from '@/config/content'

/* Liga a inscrição ao check-in: um ID aleatório criado no navegador, enviado
   com a inscrição e depois com cada resposta do check-in. Aleatório (e não o
   ID do banco) para ninguém conseguir mexer nas respostas de outra pessoa. */
const CHAVE = 'oma_sessao'

export type Sessao = { id: string; origem?: Origem; nome?: string }

export function lerSessao(): Sessao | null {
  try {
    const bruto = localStorage.getItem(CHAVE)
    return bruto ? (JSON.parse(bruto) as Sessao) : null
  } catch {
    return null
  }
}

export function gravarSessao(sessao: Sessao) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(sessao))
  } catch {
    /* Sem storage, o check-in começa uma sessão nova. */
  }
}

export function novoId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`
}
