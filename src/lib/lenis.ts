import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

let lenis: Lenis | null = null

/** Rolagem suave da página. Com "reduzir movimento" ligado no sistema, fica a
    rolagem nativa. */
export function initLenis() {
  if (typeof window === 'undefined' || lenis) return lenis
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null
  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) })
  const raf = (time: number) => {
    lenis?.raf(time)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)
  return lenis
}

/** Rola até o formulário de inscrição e põe o foco no primeiro campo. */
export function scrollToForm() {
  const alvo = document.getElementById('inscricao')
  if (!alvo) return
  const focar = () => alvo.querySelector<HTMLInputElement>('input')?.focus({ preventScroll: true })
  if (lenis) lenis.scrollTo(alvo, { offset: -24, onComplete: focar })
  else {
    alvo.scrollIntoView({ block: 'start' })
    focar()
  }
}
