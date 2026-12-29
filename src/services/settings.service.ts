import type { HomeContent, StoreSettings } from '@/types'
import { latency, mockDb } from './mockDb'

export const settingsService = {
  async get(): Promise<StoreSettings> {
    await latency(100)
    return mockDb.getSettings()
  },
  async update(patch: Partial<StoreSettings>): Promise<StoreSettings> {
    await latency(120)
    return mockDb.setSettings({ ...mockDb.getSettings(), ...patch })
  },
}

export const contentService = {
  async get(): Promise<HomeContent> {
    await latency(100)
    return mockDb.getContent()
  },
  async update(patch: Partial<HomeContent>): Promise<HomeContent> {
    await latency(120)
    return mockDb.setContent({ ...mockDb.getContent(), ...patch })
  },
}
