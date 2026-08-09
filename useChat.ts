/**
 * src/hooks/useChat.ts — Manages the active chat session state.
 *
 * Responsibilities:
 *  - Loads the full message history for a given sessionId from the API.
 *  - Sends new messages and appends both the user message and the AI reply
 *    optimistically so the UI is responsive.
 *  - Exposes a `loading` flag for the "thinking" indicator.
 */

import { useState, useEffect, useCallback } from 'react'
import { sendMessage, getSession } from '../services/api'
import type { ChatMessage } from '../types'

interface UseChatReturn {
  messages: ChatMessage[]
  loading: boolean
  error: string | null
  send: (text: string) => Promise<void>
}

export function useChat(
  sessionId: string | null,
  onSessionCreated: (id: string) => void,
): UseChatReturn {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load history whenever the active session changes
  useEffect(() => {
    if (!sessionId) {
      setMessages([])
      return
    }
    let cancelled = false
    setLoading(true)
    getSession(sessionId)
      .then(res => {
        if (!cancelled) setMessages(res.session.messages)
      })
      .catch(err => {
        if (!cancelled) setError((err as Error).message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [sessionId])

  const send = useCallback(
    async (text: string) => {
      if (!text.trim()) return
      setError(null)

      // Optimistically add the user message so the UI reacts immediately
      const optimisticUserMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'user',
        content: text.trim(),
        timestamp: new Date().toISOString(),
      }
      setMessages(prev => [...prev, optimisticUserMsg])
      setLoading(true)

      try {
        const res = await sendMessage({
          session_id: sessionId ?? undefined,
          message: text.trim(),
        })

        // If a new session was created, notify the parent
        if (res.is_new_session) {
          onSessionCreated(res.session_id)
        }

        // Replace optimistic message with the server-confirmed one, then
        // append the assistant reply
        setMessages(prev => {
          const withoutOptimistic = prev.filter(m => m.id !== optimisticUserMsg.id)
          return [
            ...withoutOptimistic,
            // The backend returns the assistant message; construct the user
            // message from the request since the backend doesn't echo it.
            optimisticUserMsg,
            res.message,
          ]
        })
      } catch (err) {
        setError((err as Error).message)
        // Remove the optimistic message on failure
        setMessages(prev => prev.filter(m => m.id !== optimisticUserMsg.id))
      } finally {
        setLoading(false)
      }
    },
    [sessionId, onSessionCreated],
  )

  return { messages, loading, error, send }
}
