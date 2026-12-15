/** 案件データと言語ごとの名称から、期間の図の行と目盛りを作る。 */
import { AS_OF, PROJECTS, TRAINING } from '@/content/projects'
import type { LocaleCode, SiteContent } from '@/content/types'
import type { GanttRow } from '@/components/charts/GanttChart'
import { countMonths, formatMonthCount, formatPeriod, monthIndex } from '@/lib/period'

const AXIS_START = TRAINING.start
const AXIS_END = AS_OF

export function buildPeriodChart(locale: LocaleCode, career: SiteContent['career']) {
  const toRow = (start: string, end: string | undefined) => {
    const length = countMonths(start, end ?? AS_OF)
    return {
      offset: monthIndex(start) - monthIndex(AXIS_START),
      length,
      period: formatPeriod(locale, start, end),
      duration: formatMonthCount(locale, length),
    }
  }

  // 上から古い順にして、時間が右下へ進むように読ませる。
  const rows: GanttRow[] = [
    {
      key: 'training',
      label: career.charts.trainingLabel,
      isMuted: true,
      ...toRow(TRAINING.start, TRAINING.end),
    },
    ...[...PROJECTS].reverse().map((project) => ({
      key: project.id,
      label: career.entries.find((entry) => entry.id === project.id)?.short ?? project.id,
      isEmphasized: !project.end,
      ...toRow(project.start, project.end),
    })),
  ]

  const firstYear = Number(AXIS_START.slice(0, 4))
  const lastYear = Number(AXIS_END.slice(0, 4))
  const ticks = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => ({
    label: String(firstYear + index),
    offset: index * 12,
  }))

  const formatRange = (period: string, duration: string) =>
    locale === 'ja' ? `${period}（${duration}）` : `${period} (${duration})`

  return { rows, ticks, totalMonths: countMonths(AXIS_START, AXIS_END), formatRange }
}
