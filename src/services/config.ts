/**
 * One switch to move the whole app from the mock layer to real APIs.
 * Set VITE_DATA_SOURCE=api and VITE_API_URL in .env to go live.
 */
export const DATA_SOURCE = (import.meta.env.VITE_DATA_SOURCE as string | undefined) ?? 'mock'
export const API_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? ''
export const IS_MOCK = DATA_SOURCE !== 'api'
