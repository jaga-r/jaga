/**
 * src/components/Chat/MessageBubble.tsx
 *
 * Renders a single chat message.  Markdown is rendered via react-markdown
 * so the AI can use code blocks, bold text, lists, etc.
 */
import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { ChatMessage } from '../../types'
import styles from './MessageBubble.module.css'
import { ShieldCheck, User } from 'lucide-react'

interface Props {
  message: ChatMessage
}

const MessageBubble: React.FC<Props> = ({ message }) => {
  const isUser = message.role === 'user'

  return (
    <div className={`${styles.row} ${isUser ? styles.userRow : styles.assistantRow}`}>
      {/* Avatar */}
      <div className={`${styles.avatar} ${isUser ? styles.userAvatar : styles.assistantAvatar}`}>
        {isUser ? <User size={16} /> : <ShieldCheck size={16} />}
      </div>

      {/* Bubble */}
      <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.assistantBubble}`}>
        {isUser ? (
          <p className={styles.userText}>{message.content}</p>
        ) : (
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              // Open links in a new tab safely
              a: ({ ...props }) => (
                <a {...props} target="_blank" rel="noopener noreferrer" />
              ),
              // Style inline code
              code: ({ children, className, ...rest }) => {
                const isBlock = className?.startsWith('language-')
                return isBlock ? (
                  <code className={`${styles.codeBlock} ${className ?? ''}`} {...rest}>
                    {children}
                  </code>
                ) : (
                  <code className={styles.inlineCode} {...rest}>{children}</code>
                )
              },
            }}
          >
            {message.content}
          </ReactMarkdown>
        )}
        <time className={styles.timestamp}>
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </time>
      </div>
    </div>
  )
}

export default MessageBubble
