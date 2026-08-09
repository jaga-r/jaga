/**
 * src/hooks/useSessionList.ts — Manages the list of chat sessions shown
 * in the Sidebar.
 */

import { useState, useCallback } from 'react'
import { listSessions, deleteSession as apiDeleteSession } from '../services/api'
import type { ChatSession } from '../types'

interface UseSessionListReturn {
  sessions: ChatSession[]
  loading: boolean
  error: string | null
  fetchSessions: () => Promise<void>
  deleteSession: (id: string) => Promise<void>
}

export function useSessionList(): UseSessionListReturn {
  const [sessions, setSessions] = useState<ChatSession[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchSessions = useCallback(async () => {
    setLoading(true)
    try {
      const res = await listSessions()
      setSessions(res.sessions)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }, [])

  const deleteSession = useCallback(async (id: string) => {
    try {
      await apiDeleteSession(id)
      setSessions(prev => prev.filter(s => s.session_id !== id))
    } catch (err) {
      setError((err as Error).message)
    }
  }, [])

  return { sessions, loading, error, fetchSessions, deleteSession }
}
