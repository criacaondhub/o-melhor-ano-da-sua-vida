import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { LANDINGS, type Origem } from '@/config/content'
import { LandingPage } from '@/pages/LandingPage'
import { initLenis } from '@/lib/lenis'

/* Entrada das três LPs: o <body data-page> de cada HTML diz qual copy usar. */
const origem = (document.body.dataset.page ?? 'metas') as Origem
const content = LANDINGS[origem] ?? LANDINGS.metas

initLenis()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LandingPage content={content} />
  </StrictMode>,
)
