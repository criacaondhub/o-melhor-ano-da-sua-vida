import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE } from '@/lib/utils'

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  /** Deslocamento em px: 16 para texto, 14 para imagem. */
  y?: number
}

/* Aparição única ao entrar na tela: sobe pouco e aparece (Taste: 600–900 ms,
   14–16 px, curva expo-out). Com "reduzir movimento", já aparece pronto. */
export function Reveal({ children, className, delay = 0, y = 16 }: Props) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}
