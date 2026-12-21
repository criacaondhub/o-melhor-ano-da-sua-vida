import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/index.css'
import { Checkin } from '@/pages/Checkin'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Checkin />
  </StrictMode>,
)
