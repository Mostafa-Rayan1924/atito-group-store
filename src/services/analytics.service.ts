import type { AnalyticsSummary } from '@/types'
import { seedAnalytics } from '@/data/seed'
import { latency } from './mockDb'

export const analyticsService = {
  async summary(): Promise<AnalyticsSummary> {
    await latency(160)
    // Demo analytics. Numbers are static mock data, clearly labelled in the UI.
    return seedAnalytics
  },
}
