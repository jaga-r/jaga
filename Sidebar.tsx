/**
 * src/components/Sidebar/Sidebar.tsx
 *
 * Left-hand panel showing:
 *  - "New Chat" button
 *  - List of past sessions
 *  - Future feature placeholders (Upload, RAG, Memory, Learning)
 */
import React from 'react'
import {
  Plus,
  MessageSquare,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Upload,
  Database,
  Brain,
  BookOpen,
} from 'lucide-react'
import type { ChatSession } from '../../types'
import styles from './Sidebar.module.css'

interface Props {
  sessions: ChatSession[]
  loading: boolean
  activeSessionId: string | null
  open: boolean
  onToggle: () => void
  onSelect: (id: string) => void
  onNewChat: () => void
  onDelete: (id: string) => void
}

const Sidebar: React.FC<Props> = ({
  sessions,
  loading,
  activeSessionId,
  open,
  onToggle,
  onSelect,
  onNewChat,
  onDelete,
}) => (
  <aside className={`${styles.sidebar} ${open ? styles.open : styles.collapsed}`}>
    {/* ── Toggle ──────────────────────────────────────────────────────── */}
    <button
      className={styles.toggleBtn}
      onClick={onToggle}
      aria-label={open ? 'Collapse sidebar' : 'Expand sidebar'}
    >
      {open ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
    </button>

    {open && (
      <>
        {/* ── Brand ─────────────────────────────────────────────────── */}
        <div className={styles.brand}>
          <span className={styles.brandName}>CyberGuard</span>
          <span className={styles.brandSub}>AI Assistant</span>
        </div>

        {/* ── New Chat ──────────────────────────────────────────────── */}
        <button className={styles.newChatBtn} onClick={onNewChat}>
          <Plus size={16} />
          New Chat
        </button>

        {/* ── Session list ──────────────────────────────────────────── */}
        <nav className={styles.sessionList} aria-label="Chat history">
          {loading && <p className={styles.hint}>Loading…</p>}
          {!loading && sessions.length === 0 && (
            <p className={styles.hint}>No conversations yet.</p>
          )}
          {sessions.map(session => (
            <SessionItem
              key={session.session_id}
              session={session}
              active={session.session_id === activeSessionId}
              onSelect={() => onSelect(session.session_id)}
              onDelete={() => onDelete(session.session_id)}
            />
          ))}
        </nav>

        {/* ── Future features ───────────────────────────────────────── */}
        <div className={styles.futureSection}>
          <p className={styles.futureSectionLabel}>Coming Soon</p>
          <FutureFeatureButton icon={<Upload size={15} />}    label="Document Upload" />
          <FutureFeatureButton icon={<Database size={15} />}  label="RAG Knowledge Base" />
          <FutureFeatureButton icon={<Brain size={15} />}     label="User Memory" />
          <FutureFeatureButton icon={<BookOpen size={15} />}  label="Learning Module" />
        </div>
      </>
    )}
  </aside>
)

// ── Sub-components ────────────────────────────────────────────────────────────

interface SessionItemProps {
  session: ChatSession
  active: boolean
  onSelect: () => void
  onDelete: () => void
}

const SessionItem: React.FC<SessionItemProps> = ({
  session,
  active,
  onSelect,
  onDelete,
}) => (
  <div
    className={`${styles.sessionItem} ${active ? styles.sessionItemActive : ''}`}
    onClick={onSelect}
    role="button"
    tabIndex={0}
    onKeyDown={e => e.key === 'Enter' && onSelect()}
    aria-current={active ? 'page' : undefined}
  >
    <MessageSquare size={14} className={styles.sessionIcon} />
    <span className={styles.sessionTitle}>{session.title}</span>
    <button
      className={styles.deleteBtn}
      onClick={e => { e.stopPropagation(); onDelete() }}
      aria-label="Delete session"
    >
      <Trash2 size={13} />
    </button>
  </div>
)

interface FutureFeatureBtnProps {
  icon: React.ReactNode
  label: string
}

const FutureFeatureButton: React.FC<FutureFeatureBtnProps> = ({ icon, label }) => (
  <button className={styles.futureBtn} disabled title="Coming soon">
    {icon}
    <span>{label}</span>
  </button>
)

export default Sidebar
