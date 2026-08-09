/**
 * src/components/Chat/ChatWindow.tsx
 *
 * The main conversation area: renders the message list and the input bar.
 */
import React, { useEffect, useRef } from 'react'
import { useChat } from '../../hooks/useChat'
import MessageBubble from './MessageBubble'
import ChatInput from './ChatInput'
import TypingIndicator from './TypingIndicator'
import styles from './ChatWindow.module.css'
import { ShieldCheck } from 'lucide-react'

interface Props {
  sessionId: string | null
  onSessionCreated: (id: string) => void
}

const ChatWindow: React.FC<Props> = ({ sessionId, onSessionCreated }) => {
  const { messages, loading, error, send } = useChat(sessionId, onSessionCreated)
  const bottomRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to the latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  return (
    <div className={styles.window}>
      {/* ── Header ──────────────────────────────────────────────────── */}
      <header className={styles.header}>
        <ShieldCheck size={22} className={styles.headerIcon} />
        <span>CyberGuard AI Assistant</span>
      </header>

      {/* ── Message list ─────────────────────────────────────────────── */}
      <div className={styles.messageList}>
        {messages.length === 0 && !loading && (
          <WelcomeScreen />
        )}

        {messages.map(msg => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {loading && <TypingIndicator />}

        {error && (
          <div className={styles.errorBanner}>
            ⚠️ {error}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── Input bar ────────────────────────────────────────────────── */}
      <ChatInput onSend={send} disabled={loading} />
    </div>
  )
}

/** Shown before the first message in a new / empty session. */
const WelcomeScreen: React.FC = () => (
  <div className={styles.welcome}>
    <ShieldCheck size={52} className={styles.welcomeIcon} />
    <h2>Ask me anything about cybersecurity</h2>
    <p>
      I can help with threats &amp; vulnerabilities, secure coding, penetration
      testing, compliance frameworks, incident response, and more.
    </p>
    <ul className={styles.suggestionList}>
      {[
        'What is the OWASP Top 10?',
        'Explain SQL injection with an example and how to prevent it.',
        'How does a Man-in-the-Middle attack work?',
        'What are best practices for password storage?',
        'Explain Zero Trust Architecture.',
      ].map(q => (
        <li key={q} className={styles.suggestion}>{q}</li>
      ))}
    </ul>
  </div>
)

export default ChatWindow
