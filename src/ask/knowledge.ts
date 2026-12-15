import { createHash } from 'node:crypto'
import en from '@/content/en'
import ja from '@/content/ja'
import { FACTS } from '@/content/facts'
import { AS_OF, PHASES, PROJECTS, projectTechNames, TRAINING } from '@/content/projects'
import type { LocaleCode, SiteContent } from '@/content/types'
import { countMonths, formatMonth, formatMonthCount, formatPeriod } from '@/lib/period'
import { caseStudyPath, routes } from '@/lib/routes'
import { formatTeam } from '@/lib/team'

/**
 * Ask AI（RAG）の知識ベース。
 *
 * サイトの表示に使うのと同じ src/content/{ja,en}.ts の公開内容だけから作る。
 * そのためアシスタントは未公開の情報を知ることも漏らすこともできず、
 * サイトと検索用の索引の内容がずれない。
 * 事前生成した埋め込みがチャンクと一致しなくなると、`npm run ask:check` が失敗する。
 */
export type ChunkKind = 'profile' | 'impact' | 'case-study' | 'skills' | 'career' | 'certification'

export interface KnowledgeChunk {
  id: string
  kind: ChunkKind
  title: string
  /** 埋め込みの対象で、LLM に文脈として渡すテキスト。 */
  text: string
  /** 参照元として表示する、言語に依存しないリンク（例: "/achievements/slug"、"/skills"）。 */
  href: string
  /** 埋め込みが古くなったことを検出するための、内容の短いハッシュ。 */
  hash: string
}

type Draft = Omit<KnowledgeChunk, 'hash'>

const tierLabel = {
  ja: {
    professional: '実務経験',
    personal: '個人開発',
    learning: '学習中・今後の関心（実務経験として扱わない）',
  },
  en: {
    professional: 'Professional experience',
    personal: 'Personal projects',
    learning: 'Studying or interested in (not professional experience)',
  },
} as const

const lines = (...parts: (string | string[] | undefined | false)[]) =>
  parts
    .flat()
    .filter((p): p is string => Boolean(p && p.trim()))
    .join('\n')

function build(locale: LocaleCode, c: SiteContent): Draft[] {
  const L = (jaText: string, enText: string) => (locale === 'ja' ? jaText : enText)
  const chunks: Draft[] = []

  chunks.push({
    id: 'profile',
    kind: 'profile',
    title: L('基本情報', 'Overview'),
    href: routes.home,
    text: lines(
      `${c.home.name} (${c.home.nameAlt}) — ${c.home.role}`,
      c.home.lead,
      c.home.intro,
      `${c.home.strengthsTitle}:`,
      ...c.home.strengths.map((s) => `${s.title}: ${s.body} ${s.tech}`),
      c.home.facts.map((f) => `${f.label}: ${f.value}`),
    ),
  })

  chunks.push({
    id: 'background',
    kind: 'profile',
    title: c.profile.backgroundTitle,
    href: routes.profile,
    text: lines(c.profile.background),
  })

  chunks.push({
    id: 'working-style',
    kind: 'profile',
    title: L('仕事の進め方', 'How I work'),
    href: routes.profile,
    text: lines(c.profile.principles.map((p) => `${p.title}: ${p.body}`)),
  })

  chunks.push({
    id: 'career-goals',
    kind: 'profile',
    title: L('今後のキャリア・目指すエンジニア像', 'Career goals'),
    href: routes.profile,
    text: lines(c.profile.next),
  })

  chunks.push({
    id: 'impact',
    kind: 'impact',
    title: L('主な実績（数値）', 'Key results (numbers)'),
    href: routes.achievements,
    text: lines(
      c.achievements.metrics.map(
        (m) => `${m.label}: ${m.value}${m.unit ?? ''} — ${m.detail ?? ''}`,
      ),
    ),
  })

  for (const cs of c.caseStudies) {
    const base = { kind: 'case-study' as const, href: caseStudyPath(cs) }
    const kind = tierLabel[locale][cs.kind === 'work' ? 'professional' : 'personal']
    const head = `[${kind}] ${L('事例', 'Case study')}: ${cs.title}${cs.status ? ` [${cs.status}]` : ''}`
    chunks.push({
      ...base,
      id: `cs-${cs.slug}-overview`,
      title: cs.title,
      text: lines(head, cs.summary, cs.overview, `${L('担当', 'Role')}: ${cs.role.join(' / ')}`),
    })
    chunks.push({
      ...base,
      id: `cs-${cs.slug}-approach`,
      title: `${cs.title} — ${L('課題とアプローチ', 'Challenge and approach')}`,
      text: lines(head, cs.challenge, cs.approach),
    })
    chunks.push({
      ...base,
      id: `cs-${cs.slug}-implementation`,
      title: `${cs.title} — ${L('実装と技術', 'Implementation and technologies')}`,
      text: lines(
        head,
        cs.implementation,
        `${L('使用技術', 'Technologies')}: ${cs.technologies.join(', ')}`,
      ),
    })
    chunks.push({
      ...base,
      id: `cs-${cs.slug}-results`,
      title: `${cs.title} — ${L('成果と学び', 'Results and learnings')}`,
      text: lines(
        head,
        cs.highlights.map((h) => `${h.label}: ${h.value}${h.unit ?? ''}`),
        cs.results,
        cs.learnings,
        cs.notes,
      ),
    })
  }

  for (const tier of c.skills.tiers) {
    chunks.push({
      id: `skills-${tier.id}`,
      kind: 'skills',
      title: `${L('スキル', 'Skills')}: ${tierLabel[locale][tier.id]}`,
      href: routes.skills,
      text: lines(
        `[${tierLabel[locale][tier.id]}] ${tier.title} — ${tier.description}`,
        tier.groups.map((g) => `${g.title}: ${[...g.items, ...(g.more ?? [])].join(', ')}`),
        tier.id === 'professional' &&
          `${c.skills.participation.title}: ${c.skills.participation.body} ${c.skills.participation.note}`,
      ),
    })
  }

  const oldestStart = PROJECTS.map((p) => p.start).sort()[0]
  c.career.entries.forEach((e) => {
    const project = PROJECTS.find((p) => p.id === e.id)
    if (!project) return
    const period = formatPeriod(locale, project.start, project.end)
    const share = project.frontendShare
    chunks.push({
      id: `career-${e.id}`,
      kind: 'career',
      title: `${L('経歴', 'Career')}: ${period} ${e.title}`,
      href: routes.career,
      text: lines(
        `${period} — ${e.title} (${e.domain})`,
        formatTeam(locale, project),
        e.id === 'energy' && c.career.charts.gapNote,
        `${c.career.charts.overviewLabel}: ${e.overview}`,
        `${L('フロントエンド:バックエンド（概算）', 'Frontend:backend (approximate)')} = ${share}:${10 - share}`,
        `${c.career.charts.phaseTitle}: ${PHASES.flatMap((id) => (e.phases[id] ? [`${c.career.charts.phases[id]}=${e.phases[id]}`] : [])).join(', ')}`,
        `${c.career.charts.roleLabel}:`,
        e.points,
        `${c.skills.matrix.title}: ${projectTechNames(project).join(', ')}`,
        project.tech.includes('Claude Code') &&
          L(
            `Claude Code の業務利用は ${formatMonth(locale, FACTS.aiDrivenStart)} から`,
            `Claude Code used at work since ${formatMonth(locale, FACTS.aiDrivenStart)}`,
          ),
        `${L('参画期間', 'Time on project')}: ${formatMonthCount(locale, countMonths(project.start, project.end ?? AS_OF))}${project.end ? '' : L(`（${formatMonth(locale, AS_OF)} 時点）`, ` (as of ${formatMonth(locale, AS_OF)})`)}`,
        // 最も古い案件に、その前の研修期間を添える。
        project.start === oldestStart &&
          `${c.career.charts.trainingLabel}: ${formatPeriod(locale, TRAINING.start, TRAINING.end)}`,
      ),
    })
  })

  chunks.push({
    id: 'certifications',
    kind: 'certification',
    title: c.career.certificationsTitle,
    href: routes.career,
    text: lines(c.career.certifications.map((x) => `${x.name} (${x.date}, ${x.issuer})`)),
  })

  return chunks
}

const hash = (d: Draft) =>
  createHash('sha256').update(`${d.title}\n${d.href}\n${d.text}`).digest('hex').slice(0, 16)

const cache: Partial<Record<LocaleCode, KnowledgeChunk[]>> = {}

export function getKnowledge(locale: LocaleCode): KnowledgeChunk[] {
  return (cache[locale] ??= build(locale, locale === 'ja' ? ja : en).map((d) => ({
    ...d,
    hash: hash(d),
  })))
}
