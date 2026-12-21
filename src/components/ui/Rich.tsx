import { Fragment, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/* Lê a marcação dos textos do content.ts:
     **negrito**  ==Menta==  ^^Dourado^^  [[pendência]]
   As marcas podem se aninhar (ex.: **[[X]] dias**). */
const TOKEN = /(\*\*.+?\*\*|==.+?==|\^\^.+?\^\^|\[\[.+?\]\])/g

function parse(text: string, strongClass?: string): ReactNode[] {
  return text.split(TOKEN).map((part, i) => {
    if (!part) return null
    if (part.startsWith('**') && part.endsWith('**'))
      return (
        <strong key={i} className={strongClass}>
          {parse(part.slice(2, -2), strongClass)}
        </strong>
      )
    if (part.startsWith('==') && part.endsWith('=='))
      return (
        <span key={i} className="text-menta">
          {parse(part.slice(2, -2), strongClass)}
        </span>
      )
    if (part.startsWith('^^') && part.endsWith('^^'))
      return (
        <span key={i} className="text-dourado">
          {parse(part.slice(2, -2), strongClass)}
        </span>
      )
    if (part.startsWith('[[') && part.endsWith(']]'))
      return (
        <mark key={i} className="pendente bg-transparent" title="Valor pendente na copy">
          [{part.slice(2, -2)}]
        </mark>
      )
    return <Fragment key={i}>{part}</Fragment>
  })
}

type Props = {
  text: string
  /** Classe aplicada aos trechos em negrito (ex.: cor de destaque). */
  strongClass?: string
  className?: string
}

export function Rich({ text, strongClass, className }: Props) {
  const nodes = parse(text, strongClass)
  return className ? <span className={cn(className)}>{nodes}</span> : <>{nodes}</>
}
