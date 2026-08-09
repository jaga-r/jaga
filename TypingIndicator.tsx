/**
 * src/components/Chat/TypingIndicator.tsx
 *
 * Three animated dots shown while the AI is generating a response.
 */
import React from 'react'
import styles from './TypingIndicator.module.css'
import { ShieldCheck } from 'lucide-react'

const TypingIndicator: React.FC = () => (
  <div className={styles.row}>
    <div className={styles.avatar}>
      <ShieldCheck size={16} />
    </div>
    <div className={styles.bubble}>
      <span className={styles.dot} />
      <span className={styles.dot} />
      <span className={styles.dot} />
    </div>
  </div>
)

export default TypingIndicator
