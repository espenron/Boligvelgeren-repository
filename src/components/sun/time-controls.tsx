import { useEffect, useState } from 'react'
import { MINUTES_PER_DAY, formatMinuteOfDay } from '../../lib/solar-position'
import { ChipGroup } from '../ui/chip-group'
import styles from './time-controls.module.css'

interface TimeControlsProps {
  minute: number // minutes after local midnight, 0–1440
  onMinuteChange: (minute: number) => void
  playFromMinute: number // where playback starts when the day is over (e.g. sunrise)
}

const STEP_MINUTES = 10
const TICK_MS = 120 // one 10-minute step per tick: a whole day in about 17 seconds
const quickMinutes = [9 * 60, 12 * 60, 17 * 60, 20 * 60]

// Slider for the whole day + quick buttons (testers struggled with the slider alone) + play/pause.
export function TimeControls({ minute, onMinuteChange, playFromMinute }: TimeControlsProps) {
  const [playing, setPlaying] = useState(false)

  // One step per tick while playing. The timeout is cleared on pause, change and unmount.
  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      const next = Math.min(minute + STEP_MINUTES, MINUTES_PER_DAY)
      onMinuteChange(next)
      if (next >= MINUTES_PER_DAY) setPlaying(false)
    }, TICK_MS)
    return () => window.clearTimeout(timer)
  }, [playing, minute, onMinuteChange])

  function togglePlaying() {
    if (!playing && minute >= MINUTES_PER_DAY) {
      onMinuteChange(Math.floor(playFromMinute / STEP_MINUTES) * STEP_MINUTES)
    }
    setPlaying(!playing)
  }

  function chooseMinute(value: number) {
    setPlaying(false)
    onMinuteChange(value)
  }

  return (
    <div className={styles.controls}>
      <div className={styles.header}>
        <strong>Klokkeslett</strong>
        <strong className={styles.time}>{formatMinuteOfDay(minute)}</strong>
      </div>
      <input
        className={styles.slider}
        type="range"
        min={0}
        max={MINUTES_PER_DAY}
        step={STEP_MINUTES}
        value={minute}
        onChange={(event) => chooseMinute(Number(event.target.value))}
        aria-label="Klokkeslett"
        aria-valuetext={`Klokken ${formatMinuteOfDay(minute)}`}
      />
      <div className={styles.scale} aria-hidden="true">
        <span>00</span>
        <span>06</span>
        <span>12</span>
        <span>18</span>
        <span>24</span>
      </div>
      <ChipGroup
        label="Velg klokkeslett"
        value={quickMinutes.includes(minute) ? minute : -1}
        onChange={chooseMinute}
        options={quickMinutes.map((value) => ({ value, label: formatMinuteOfDay(value) }))}
      />
      <button type="button" className={styles.play} onClick={togglePlaying} aria-pressed={playing}>
        <span aria-hidden="true">{playing ? '❚❚' : '▶'}</span>
        {playing ? 'Pause' : 'Følg solen gjennom dagen'}
      </button>
      <p className={styles.help}>Dra håndtaket, trykk på et klokkeslett, eller spill av hele dagen.</p>
    </div>
  )
}
