import { useState } from 'react'
import { sampleStepMinutes } from '../../lib/solar-position'
import { formatClock } from '../../lib/sun'
import styles from './time-controls.module.css'

interface TimeControlsProps {
  minute: number
  lastMinute: number
  isPlaying: boolean
  onMinuteChange: (minute: number) => void
  onTogglePlay: () => void
}

export function TimeControls({
  minute,
  lastMinute,
  isPlaying,
  onMinuteChange,
  onTogglePlay,
}: TimeControlsProps) {
  const time = formatClock(minute)
  const [draft, setDraft] = useState<string | null>(null)

  // Accept both 6:05 and 0605 so a numeric phone keyboard is enough.
  function commitTime(value: string) {
    const match = /^([01]?\d|2[0-3]):?([0-5]\d)$/.exec(value)
    if (match) onMinuteChange(Number(match[1]) * 60 + Number(match[2]))
    setDraft(null)
  }

  return (
    <div className={styles.controls}>
      <div className={styles.header}>
        <label className={styles.clock}>
          <input
            type="text"
            inputMode="numeric"
            maxLength={5}
            autoComplete="off"
            aria-label="Angi klokkeslett"
            placeholder="tt:mm"
            value={draft ?? time}
            onFocus={(event) => {
              if (isPlaying) onMinuteChange(minute)
              event.currentTarget.select()
            }}
            onChange={(event) => setDraft(event.currentTarget.value)}
            onBlur={(event) => commitTime(event.currentTarget.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') event.currentTarget.blur()
            }}
          />
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m4 16 12-12a2.8 2.8 0 0 1 4 4L8 20l-5 1 1-5Zm10-10 4 4" />
          </svg>
        </label>
        <button type="button" className={styles.play} onClick={onTogglePlay} aria-pressed={isPlaying}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d={isPlaying ? 'M3 2h4v12H3zM9 2h4v12H9z' : 'M3 1 15 8 3 15Z'} />
          </svg>
          {isPlaying ? 'Pause' : 'Spill av dagen'}
        </button>
      </div>
      <input
        className={styles.slider}
        type="range"
        min={0}
        max={lastMinute}
        step={sampleStepMinutes}
        value={minute}
        onChange={(event) => onMinuteChange(event.currentTarget.valueAsNumber)}
        aria-label="Klokkeslett"
        aria-valuetext={`Klokken ${time}`}
      />
      <div className={styles.limits} aria-hidden="true">
        <span>{formatClock(0)}</span>
        <span>{formatClock(lastMinute)}</span>
      </div>
    </div>
  )
}
