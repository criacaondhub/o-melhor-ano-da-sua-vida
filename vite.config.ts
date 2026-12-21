import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

const page = (name: string) => path.resolve(import.meta.dirname, `${name}.html`)

/* As páginas vivem em territoriodaforja.com.br (/metas, /prosperidade, /saude,
   /obrigado e /obrigado/painel), servidas por um container próprio. Os
   arquivos (JS, CSS, imagens) ficam sob /o-melhor-ano/ para não colidir com o
   /assets do site principal, que divide o mesmo domínio. */
export default defineConfig({
  base: '/o-melhor-ano/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  // Em produção o Traefik manda /api para a API do site principal; no dev,
  // quem faz esse papel é o proxy (API rodando local na porta 3000).
  server: {
    proxy: { '/api': 'http://localhost:3000' },
  },
  preview: {
    proxy: { '/api': 'http://localhost:3000' },
  },
  build: {
    rollupOptions: {
      input: {
        metas: page('metas'),
        prosperidade: page('prosperidade'),
        saude: page('saude'),
        obrigado: page('obrigado'),
        painel: page('painel'),
      },
    },
  },
})
