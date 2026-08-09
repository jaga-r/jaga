/**
 * src/components/Chat/ChatInput.tsx
 *
 * The message input bar at the bottom of the chat window.
 * Supports Shift+Enter for newlines and Enter to submit.
 */
import React, { useState, useRef, KeyboardEvent } from 'react'
import { SendHorizonal } from 'lucide-react'
import styles from './ChatInput.module.css'

interface Props {
  onSend: (text: string) => void
  disabled?: boolean
}

const ChatInput: React.FC<Props> = ({ onSend, disabled = false }) => {
  const [text, setText] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    const trimmed = text.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setText('')
    // Reset textarea height
    if (textareaRef.current) textareaRef.current.style.height = 'auto'
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  // Auto-grow the textarea up to ~6 lines
  const handleInput = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }

  return (
    <div className={styles.bar}>
      <textarea
        ref={textareaRef}
        className={styles.textarea}
        placeholder="Ask a cybersecurity question… (Enter to send, Shift+Enter for newline)"
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        onInput={handleInput}
        disabled={disabled}
        rows={1}
        aria-label="Message input"
      />
      <button
        className={styles.sendBtn}
        onClick={handleSend}
        disabled={disabled || !text.trim()}
        aria-label="Send message"
      >
        <SendHorizonal size={20} />
      </button>
    </div>
  )
}

export default ChatInput
