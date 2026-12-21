import type { LandingContent } from '@/config/content'
import { Hero } from '@/components/sections/Hero'

/* Uma LP = a mesma sequência de seções do artifact, com a copy da origem
   (metas, prosperidade ou saúde). Seções que só existem numa versão aparecem
   quando o content.ts traz o bloco dela. */
export function LandingPage({ content }: { content: LandingContent }) {
  return (
    <main>
      <Hero content={content} />
    </main>
  )
}
