import { useEffect, useState } from 'react'
import { formatDeadline, formatTimeLeft } from '../../lib/deadline'
import styles from './deadline-notice.module.css'

interface DeadlineNoticeProps {
  deadline: Date
  showDemoNote?: boolean
}

export function DeadlineNotice({ deadline, showDemoNote = false }: DeadlineNoticeProps) {
  const deadlineMs = deadline.getTime()
  const [now, setNow] = useState(Date.now)
  const timeLeft = deadlineMs - now
  const expired = timeLeft <= 0

  useEffect(() => {
    if (expired) return

    const intervalId = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(intervalId)
  }, [expired])

  return (
    <div className={styles.notice}>
      <p className={styles.label}>Frist for å sende valget</p>
      <p>
        <time dateTime={deadline.toISOString()}>{formatDeadline(deadline)}</time>
      </p>
      <p className={styles.detail}>
        {expired ? (
          <>
            {formatTimeLeft(timeLeft)}
            {showDemoNote && ' Du kan fortsatt prøve å sende valget i prototypen.'}
          </>
        ) : (
          <>
            Eksempelfrist · <span role="timer">{formatTimeLeft(timeLeft)}</span>
          </>
        )}
      </p>
    </div>
  )
}
