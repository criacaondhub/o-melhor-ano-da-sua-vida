import { FOOTER } from '@/config/content'
import { asset } from '@/lib/utils'

export function Footer() {
  return (
    <footer className="bg-abismo py-12 text-center">
      <div className="container-site flex flex-col items-center gap-5">
        <img
          src={asset('assets/logo/logo-horizontal_negativa.svg')}
          alt="O Melhor Ano da Sua Vida"
          width={1007}
          height={241}
          loading="lazy"
          className="w-[140px]"
        />
        <p className="max-w-[40rem] text-[13px] leading-relaxed text-balance text-nevoa">
          {FOOTER.copyright} · {FOOTER.aviso}
        </p>
        <p className="text-[13px] text-nevoa">{FOOTER.creditos}</p>
      </div>
    </footer>
  )
}
