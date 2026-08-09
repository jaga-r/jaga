/**
 * src/services/api.ts — Axios-based API client for the CyberAssistant backend.
 *
 * All network calls are centralised here so the rest of the app never
 * imports axios directly.  Swap the baseURL for a different environment
 * without touching any component.
 */

import axios from 'axios'
import type {
  ChatRequest,
  ChatResponse,
  HistoryResponse,
  SessionDetailResponse,
} from '../types'

// In development, Vite's proxy forwards /api → http://localhost:8000
// In production, set VITE_API_BASE_URL in your environment.
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

const client = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 60_000, // 60 s — LLM calls can be slow
})

// ── Response interceptor: surface friendly error messages ───────────────────
client.interceptors.response.use(
  res => res,
  err => {
    const detail: string =
      err?.response?.data?.detail ?? err?.message ?? 'Unknown error'
    return Promise.reject(new Error(detail))
  },
)

// ── Chat ─────────────────────────────────────────────────────────────────────

/** Send a user message; optionally continue an existing session. */
export async function sendMessage(payload: ChatRequest): Promise<ChatResponse> {
  const { data } = await client.post<ChatResponse>('/api/chat', payload)
  return data
}

// ── History ──────────────────────────────────────────────────────────────────

/** List all sessions (no messages included — lightweight). */
export async function listSessions(): Promise<HistoryResponse> {
  const { data } = await client.get<HistoryResponse>('/api/history')
  return data
}

/** Fetch a single session with its full message history. */
export async function getSession(sessionId: string): Promise<SessionDetailResponse> {
  const { data } = await client.get<SessionDetailResponse>(`/api/history/${sessionId}`)
  return data
}

/** Permanently delete a session. */
export async function deleteSession(sessionId: string): Promise<void> {
  await client.delete(`/api/history/${sessionId}`)
}

// ── Future feature stubs ─────────────────────────────────────────────────────
// Uncomment and implement when backend routes are ready.

// export async function uploadDocument(file: File): Promise<DocumentUploadResponse> {
//   const form = new FormData()
//   form.append('file', file)
//   const { data } = await client.post('/api/documents', form, {
//     headers: { 'Content-Type': 'multipart/form-data' },
//   })
//   return data
// }

// export async function searchKnowledgeBase(query: string) {
//   const { data } = await client.post('/api/rag/search', { query })
//   return data
// }

// export async function getUserMemory() {
//   const { data } = await client.get('/api/memory')
//   return data
// }

// export async function getLearningModules() {
//   const { data } = await client.get('/api/learning')
//   return data
// }
