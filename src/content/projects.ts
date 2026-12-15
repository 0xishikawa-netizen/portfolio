/**
 * 案件の事実データ（言語に依存しない）。グラフ・表・経歴の表示はすべてここから作る。
 *名称と説明文は ja.ts / en.ts に置く。
 */
export type ProjectId = 'nonLife' | 'life' | 'energy' | 'public'

export type PhaseId = 'survey' | 'design' | 'implementation' | 'test' | 'migration'

export interface Project {
  id: ProjectId
  /** "YYYY-MM"。end が無い案件は継続中。 */
  start: string
  end?: string
  /** 担当作業のフロントエンドの割合（10分率） */
  frontendShare: number
  /** skills の実務経験の項目名と同じ表記にする（テストで確認する） */
  tech: readonly string[]
  /** 1行にまとめて表示する技術の、この案件での版や種類。label は一覧用、cell は表の升目用 */
  versions?: Readonly<Record<string, { label: string; cell: string }>>
  team: { development: number; team?: number; total: number; isTotalApprox?: boolean }
}

/** 経歴の基準月。継続中の案件はこの月までで数える（静的生成のため固定）。 */
export const AS_OF = '2026-12'

/** 入社後の研修。案件ではないため、期間の図にだけ出す。 */
export const TRAINING = { start: '2023-01', end: '2023-02' } as const

export const PHASES: readonly PhaseId[] = [
  'survey',
  'design',
  'implementation',
  'test',
  'migration',
]

/** 新しい順。 */
export const PROJECTS: readonly Project[] = [
  {
    id: 'public',
    start: '2025-08',
    frontendShare: 5,
    team: { development: 7, team: 12, total: 60, isTotalApprox: true },
    versions: {
      Java: { label: 'Java 21', cell: '21' },
      'Spring / Spring Boot': { label: 'Spring Boot 3 / Spring Framework 6', cell: 'Boot 3' },
    },
    tech: [
      'Java',
      'JavaScript',
      'HTML / CSS',
      'SQL',
      'PL/pgSQL',
      'Spring / Spring Boot',
      'Thymeleaf',
      'Alpine.js',
      'Tabulator.js',
      'MyBatis',
      'PostgreSQL',
      'Git',
      'GitBucket',
      'Maven',
      'Jenkins',
      'Claude Code',
    ],
  },
  {
    id: 'energy',
    start: '2025-01',
    end: '2025-07',
    frontendShare: 6,
    team: { development: 4, total: 20 },
    versions: {
      Java: { label: 'Java 17', cell: '17' },
      'Vue.js 2 / 3': { label: 'Vue.js 3', cell: '3' },
      'Spring / Spring Boot': { label: 'Spring Boot', cell: 'Boot' },
    },
    tech: [
      'Java',
      'JavaScript',
      'TypeScript',
      'Spring / Spring Boot',
      'Vue.js 2 / 3',
      'Vuetify',
      'Axios',
      'JUnit',
      'PostgreSQL',
      'Jenkins',
    ],
  },
  {
    id: 'life',
    start: '2023-08',
    end: '2024-11',
    frontendShare: 8,
    team: { development: 5, total: 100 },
    versions: {
      'Vue.js 2 / 3': { label: 'Vue.js 2', cell: '2' },
      'Spring / Spring Boot': { label: 'Spring', cell: 'Spring' },
    },
    tech: [
      'Java',
      'JavaScript',
      'TypeScript',
      'Spring / Spring Boot',
      'Vue.js 2 / 3',
      'Bootstrap',
      'Oracle Database 12c',
      'Shell',
    ],
  },
  {
    id: 'nonLife',
    start: '2023-03',
    end: '2023-07',
    frontendShare: 0,
    team: { development: 8, total: 50 },
    versions: { Java: { label: 'Java 8', cell: '8' } },
    tech: ['Java', 'JavaScript', 'SQL', 'JSF', 'JUnit', 'DB2'],
  },
]

/** 案件の説明や AI の知識に出す技術名（版まで分かる名前）。 */
export const projectTechNames = (project: Project) =>
  project.tech.map((name) => project.versions?.[name]?.label ?? name)
