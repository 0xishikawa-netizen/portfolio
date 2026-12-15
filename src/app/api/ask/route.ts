import { handleAsk } from '@/server/ask/handler'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 30

export function POST(request: Request) {
  return handleAsk(request)
}

export function GET() {
  return Response.json({ error: 'method_not_allowed' }, { status: 405, headers: { Allow: 'POST' } })
}
