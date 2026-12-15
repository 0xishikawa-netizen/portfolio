import askEn from '@/content/ask/en'
import askJa from '@/content/ask/ja'
import type { AskContent } from '@/content/ask/types'
import type { LocaleCode } from '@/content/types'

const dictionaries: Record<LocaleCode, AskContent> = { ja: askJa, en: askEn }

export const getAskContent = (locale: LocaleCode): AskContent => dictionaries[locale]

/** チャットパネルを開くイベント（ホームの黒猫が送る）。 */
export const ASK_OPEN_EVENT = 'ask-ai:open'

/** チャットパネルの開閉や、生成の開始・終了のときに送る window のイベント。 */
export const ASK_STATE_EVENT = 'ask-ai:state'
export interface AskStateDetail {
  open: boolean
  busy: boolean
}
