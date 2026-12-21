import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Caminho de um arquivo de public/ (ex.: "assets/fotos/x.webp") com o base
    do Vite (/o-melhor-ano/) na frente. Os caminhos no content.ts ficam sem
    barra inicial. */
export function asset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}

/** Curva única das animações da página (expo-out). */
export const EASE = [0.16, 1, 0.3, 1] as const
