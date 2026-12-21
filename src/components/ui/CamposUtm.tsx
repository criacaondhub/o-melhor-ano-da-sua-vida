import { UTM_KEYS, type Utms } from '@/lib/utm'

/** Campos ocultos com os UTMs (vazios quando não há). */
export function CamposUtm({ utms }: { utms: Utms }) {
  return UTM_KEYS.map((key) => <input key={key} type="hidden" name={key} value={utms[key] ?? ''} />)
}
