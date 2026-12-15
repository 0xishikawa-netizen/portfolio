import { countMonths } from '../lib/period'
import { AS_OF, PROJECTS, type ProjectId } from './projects'

/**
 * 公開する数値の管理元（言語に依存しない）。ja.ts / en.ts の文章は、ここの値を埋め込んで作る。
 * 値を変えるのは、職務経歴書などで確認できた場合だけ。
 */
export const FACTS = {
  /** IT エンジニアとして働き始めた月 */
  careerStart: '2023-01',
  /** 現案件で担当した新規画面の数 */
  screens: 72,
  /** 1画面あたりの API 本数（概数） */
  apisPerScreen: 3,
  /** 自分で作成した共通関数・処理の数（概算の下限） */
  sharedFunctions: 50,
  dbFunctions: 4,
  dbViews: 13,
  /** 一覧表示・集計処理の改善後の秒数。改善前は「数分」としか分からない */
  sqlAfterSeconds: 2.3,
  /** AI 駆動開発（Claude Code）を業務で使い始めた月 */
  aiDrivenStart: '2026-09',
  reservationStart: '2026-09',
} as const

export const CERTIFICATION_DATES = { python: '2024-06', gKentei: '2026-09' } as const

/** 基準月（AS_OF）時点の IT エンジニア歴。現在日付では増やさない。 */
export const EXPERIENCE_YEARS = Math.round(countMonths(FACTS.careerStart, AS_OF) / 12)

/** 案件への参画月数。継続中は基準月まで。 */
export const projectMonths = (id: ProjectId) => {
  const project = PROJECTS.find((item) => item.id === id)
  return project ? countMonths(project.start, project.end ?? AS_OF) : 0
}

/** Vue.js・TypeScript を使う案件（生命保険・電力）の参画月数。技術の利用期間ではない。 */
export const VUE_PROJECT_MONTHS = projectMonths('life') + projectMonths('energy')
