/**
 * すべての言語で共有するコンテンツの型。
 * `ja.ts` と `en.ts` はどちらも `SiteContent` を満たす必要があるため、
 * 翻訳の抜けは実行時ではなく型エラーで分かる。
 */

import type { PhaseId, ProjectId } from './projects'

export type LocaleCode = 'ja' | 'en'

export interface NavItem {
  /** 言語に依存しないパス。例: "/career" */
  href: string
  label: string
}

export interface Metric {
  /** 表示する値（例: "72"、"~2.3"）。数値を作り出さない。 */
  value: string
  unit?: string
  label: string
  detail?: string
}

export type CaseStudyVisual =
  'web-app' | 'performance' | 'ai-workflow' | 'concept' | 'rag' | 'aether'

/** work は開発実績（/achievements）、personal は個人開発（/projects）に表示する。 */
export type CaseStudyKind = 'work' | 'personal'

export interface CaseStudySection {
  overview: string
  challenge: string[]
  role: string[]
  approach: string[]
  implementation: string[]
  results: string[]
  learnings: string[]
}

export interface CaseStudy extends CaseStudySection {
  slug: string
  kind: CaseStudyKind
  /** カードと詳細の上に出す短い分類名 */
  category: string
  title: string
  summary: string
  status?: string
  /** 一覧と詳細に出す事実（2〜3件） */
  highlights: Metric[]
  technologies: string[]
  /** 守秘義務や担当範囲の但し書き */
  notes: string[]
  visual?: CaseStudyVisual
}

export interface SkillGroup {
  title: string
  /** 主要な技術 */
  items: readonly string[]
  /** そのほかの技術 */
  more?: readonly string[]
}

export interface SkillTier {
  id: 'professional' | 'personal' | 'learning'
  title: string
  description: string
  groups: SkillGroup[]
}

/** 案件の説明。期間・技術・比率などの事実は content/projects.ts にある。 */
export interface TimelineEntry {
  id: ProjectId
  /** 図や表の行・列に使う短い名前 */
  short: string
  title: string
  domain: string
  /** 案件全体の内容。本人の担当は points に分ける */
  overview: string
  /** 工程ごとに担当した内容。無い工程は省く。 */
  phases: Partial<Record<PhaseId, string>>
  points: string[]
  /** この案件を詳しく説明する業務事例 */
  caseStudySlugs?: string[]
}

/** 職務経歴のグラフと表の文言。 */
export interface CareerChartsCopy {
  periodTitle: string
  trainingLabel: string
  phaseTitle: string
  phaseCaption: string
  phaseHeader: string
  phases: Record<PhaseId, string>
  yesLabel: string
  noLabel: string
  ratioTitle: string
  ratioCaption: string
  /** 割合の数値に添える、概算であることの注記 */
  ratioApprox: string
  frontendLabel: string
  backendLabel: string
  detailsTitle: string
  overviewLabel: string
  roleLabel: string
  environmentLabel: string
  /** 案件の記載がない月の説明 */
  gapNote: string
  /** 印刷したときの基準月の前置き */
  asOfLabel: string
}

export interface Certification {
  name: string
  date: string
  issuer: string
}

export interface UiStrings {
  skipToContent: string
  primaryNav: string
  breadcrumbs: string
  switchToLanguage: string
  themeToLight: string
  themeToDark: string
  openMenu: string
  closeMenu: string
  backToTop: string
  nextCaseStudy: string
  details: string
  technologies: string
  print: string
  repository: string
  sectionLabels: {
    overview: string
    challenge: string
    role: string
    approach: string
    implementation: string
    results: string
    learnings: string
  }
  /** 黒猫と動き停止ボタンの読み上げ名 */
  catHero: string
  catFooter: string
  motionStop: string
  motionPlay: string
}

/** 見出しと導入文を持つページ。 */
export interface PageCopy {
  title: string
  lead: string
}

/** Aether の構成図。掲載済みの事実だけを使う。 */
export interface AetherCopy {
  title: string
  caption: string
  /** 同じ記録に届く操作経路 */
  routes: { from: string; via: string }[]
  store: string
  /** `isOrdered` は手順の順序が決まっている場合だけ */
  flows: { title: string; steps: string[]; isOrdered?: boolean }[]
}
export interface PerformanceCopy {
  title: string
  beforeLabel: string
  beforeValue: string
  beforeNote: string
  afterLabel: string
  afterValue: string
  afterNote: string
  axisNote: string
  levers: { title: string; body: string }[]
  sampleTitle: string
  sampleDisclaimer: string
}

export interface AiWorkflowCopy {
  title: string
  caption: string
  steps: { key: string; title: string; body: string }[]
  contextLayers: { name: string; body: string }[]
  loopLabel: string
  platformNote: string
}

export interface RagCopy {
  title: string
  caption: string
  buildLabel: string
  runtimeLabel: string
  build: { title: string; body: string }[]
  runtime: { title: string; body: string }[]
}

export interface ConceptCopy {
  title: string
  caption: string
  badge: string
  modules: { name: string; body: string; state: 'implemented' | 'in-progress' | 'planned' }[]
  layers: { name: string; items: string[] }[]
}

export interface WebAppCopy {
  title: string
  caption: string
  layers: { name: string; items: string[] }[]
  crossCutting: string[]
  crossCuttingLabel: string
}

export interface ResumeCopy {
  title: string
  summaryTitle: string
  skillsTitle: string
  careerTitle: string
  personalTitle: string
  download: string
}

export interface SiteContent {
  resume: ResumeCopy
  meta: {
    title: string
    description: string
    ogImageAlt: string
  }
  ui: UiStrings
  nav: NavItem[]
  home: {
    name: string
    nameAlt: string
    role: string
    lead: string
    intro: string
    facts: { label: string; value: string }[]
    /** 冒頭に出す主要技術 */
    strengthsTitle: string
    /** 冒頭に出す強み。href は詳しく読めるページ。 */
    strengths: { href: string; title: string; body: string; tech: string }[]
    catHint: string
    cards: { href: string; title: string; body: string }[]
  }
  profile: PageCopy & {
    principlesTitle: string
    principles: { title: string; body: string }[]
    backgroundTitle: string
    background: string
    nextTitle: string
    next: string
  }
  achievements: PageCopy & {
    metricsTitle: string
    metrics: Metric[]
    footnote: string
  }
  projects: PageCopy
  assistant: PageCopy
  caseStudies: CaseStudy[]
  visuals: {
    webApp: WebAppCopy
    performance: PerformanceCopy
    aether: AetherCopy
    aiWorkflow: AiWorkflowCopy
    concept: ConceptCopy
    rag: RagCopy
  }
  skills: PageCopy & {
    /** 実務経験の「技術 × 案件」の表 */
    matrix: {
      title: string
      caption: string
      header: string
      /** 折りたたんだ表を開く操作の名前 */
      open: string
      yesLabel: string
      noLabel: string
    }
    /** 表の上に置く、案件への参画期間の要約 */
    participation: { title: string; body: string; note: string }
    moreLabel: string
    tiers: SkillTier[]
  }
  career: PageCopy & {
    charts: CareerChartsCopy
    entries: TimelineEntry[]
    certificationsTitle: string
    certifications: Certification[]
  }
  footer: {
    note: string
  }
}
