import { sampleStepMinutes } from '../../lib/solar-position'
import { ChipGroup } from '../ui/chip-group'
import styles from './time-controls.module.css'

interface TimeControlsProps {
  minute: number // minutes after local midnight
  timeLabel: string // e.g. "17.00"
  quickMinutes: { value: number; label: string }[]
  firstMinute: number
  lastMinute: number
  isPlaying: boolean
  onMinuteChange: (minute: number) => void
  onTogglePlay: () => void
}

// Draggable time slider, quick time buttons and play/pause.
// Testers struggled with the slider on mobile, so the quick buttons are always there too.
export function TimeControls({
  minute,
  timeLabel,
  quickMinutes,
  firstMinute,
  lastMinute,
  isPlaying,
  onMinuteChange,
  onTogglePlay,
}: TimeControlsProps) {
  const quickValues = quickMinutes.map((option) => option.value)

  return (
    <div className={styles.controls}>
      <div className={styles.header}>
        <strong>Klokkeslett</strong>
        <button type="button" className={styles.play} onClick={onTogglePlay} aria-pressed={isPlaying}>
          {isPlaying ? '⏸ Pause' : '▶ Spill av dagen'}
        </button>
        <strong className={styles.time}>{timeLabel}</strong>
      </div>
      <input
        className={styles.slider}
        type="range"
        min={firstMinute}
        max={lastMinute}
        step={sampleStepMinutes}
        value={minute}
        onChange={(event) => onMinuteChange(Number(event.target.value))}
        aria-label="Klokkeslett"
        aria-valuetext={`Klokken ${timeLabel}`}
      />
      <ChipGroup
        label="Velg klokkeslett"
        value={quickValues.includes(minute) ? minute : -1}
        onChange={onMinuteChange}
        options={quickMinutes}
      />
    </div>
  )
}
