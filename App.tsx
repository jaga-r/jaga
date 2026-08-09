/**
 * src/App.tsx — Root component.
 *
 * Wires together the Sidebar (session list) and the ChatWindow.
 * All state that must be shared between them lives here.
 */
import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar/Sidebar'
import ChatWindow from './components/Chat/ChatWindow'
import { useSessionList } from './hooks/useSessionList'
import styles from './App.module.css'

const App: React.FC = () => {
  const { sessions, loading, fetchSessions, deleteSession } = useSessionList()
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Refresh session list whenever the active session changes
  // (a new session may have been created by the ChatWindow)
  useEffect(() => {
    fetchSessions()
  }, [activeSessionId]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleNewChat = () => setActiveSessionId(null)

  const handleDeleteSession = async (id: string) => {
    await deleteSession(id)
    if (activeSessionId === id) setActiveSessionId(null)
  }

  return (
    <div className={styles.layout}>
      <Sidebar
        sessions={sessions}
        loading={loading}
        activeSessionId={activeSessionId}
        open={sidebarOpen}
        onToggle={() => setSidebarOpen(v => !v)}
        onSelect={setActiveSessionId}
        onNewChat={handleNewChat}
        onDelete={handleDeleteSession}
      />
      <main className={styles.main}>
        <ChatWindow
          sessionId={activeSessionId}
          onSessionCreated={(id) => {
            setActiveSessionId(id)
            fetchSessions()
          }}
        />
      </main>
    </div>
  )
}

export default App
