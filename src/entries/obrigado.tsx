import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/index.css'

// Check-in: construído depois das LPs.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main className="grid min-h-svh place-items-center bg-abismo p-6 text-marfim">Check-in em construção</main>
  </StrictMode>,
)
