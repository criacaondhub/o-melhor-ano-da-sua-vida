import type { LandingContent } from '@/config/content'
import { Hero } from '@/components/sections/Hero'
import { Alcance } from '@/components/sections/Alcance'
import { Padroes } from '@/components/sections/Padroes'
import { Numeros } from '@/components/sections/Numeros'
import { Pilares } from '@/components/sections/Pilares'
import { Mecanismo } from '@/components/sections/Mecanismo'
import { Depoimentos } from '@/components/sections/Depoimentos'
import { Bio } from '@/components/sections/Bio'
import { Faq } from '@/components/sections/Faq'
import { Footer } from '@/components/sections/Footer'

/* Uma LP = a mesma sequência de seções do artifact, com a copy da origem
   (metas, prosperidade ou saúde). Padrões (prosperidade) e Pilares (saúde) só
   aparecem quando o content.ts traz o bloco deles. */
export function LandingPage({ content }: { content: LandingContent }) {
  return (
    <>
      <main>
        <Hero content={content} />
        <Alcance content={content} />
        <Padroes content={content} />
        <Numeros content={content} />
        <Pilares content={content} />
        <Mecanismo content={content} />
        <Depoimentos content={content} />
        <Bio content={content} />
        <Faq content={content} />
      </main>
      <Footer />
    </>
  )
}
