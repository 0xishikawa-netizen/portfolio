import type { CaseStudyVisual as VisualKind, SiteContent } from '@/content/types'
import { AetherDiagram } from './AetherDiagram'
import { AiWorkflowDiagram } from './AiWorkflowDiagram'
import { ConceptDiagram } from './ConceptDiagram'
import { PerformanceCompare } from './PerformanceCompare'
import { RagPipelineDiagram } from './RagPipelineDiagram'
import { SqlSample } from './SqlSample'
import { WebAppLayers } from './WebAppLayers'

export function CaseStudyVisual({
  visual,
  visuals,
}: {
  visual: VisualKind
  visuals: SiteContent['visuals']
}) {
  switch (visual) {
    case 'web-app':
      return <WebAppLayers copy={visuals.webApp} />
    case 'performance':
      return (
        <div className="grid gap-4">
          <div className="min-w-0">
            <PerformanceCompare copy={visuals.performance} />
          </div>
          <div className="min-w-0">
            <SqlSample copy={visuals.performance} />
          </div>
        </div>
      )
    case 'ai-workflow':
      return <AiWorkflowDiagram copy={visuals.aiWorkflow} />
    case 'concept':
      return <ConceptDiagram copy={visuals.concept} />
    case 'aether':
      return <AetherDiagram copy={visuals.aether} />
    case 'rag':
      return <RagPipelineDiagram copy={visuals.rag} />
  }
}
