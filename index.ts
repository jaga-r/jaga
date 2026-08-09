/**
 * src/types/index.ts — Shared TypeScript types that mirror the backend schemas.
 *
 * Keep this in sync with backend/models/schemas.py.
 */

export type MessageRole = 'user' | 'assistant' | 'system'

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  timestamp: string // ISO-8601
}

export interface ChatSession {
  session_id: string
  title: string
  created_at: string
  updated_at: string
  messages: ChatMessage[]
}

// ── API payloads ─────────────────────────────────────────────────────────────

export interface ChatRequest {
  session_id?: string
  message: string
}

export interface ChatResponse {
  session_id: string
  message: ChatMessage
  is_new_session: boolean
}

export interface HistoryResponse {
  sessions: ChatSession[]
}

export interface SessionDetailResponse {
  session: ChatSession
}

export interface HealthResponse {
  status: string
  version: string
}
