import { useEffect, useMemo, useState } from 'react'
import { facingLabels } from '../../lib/labels'
import { facingAzimuth, nearestFacing, minutesPerDay } from '../../lib/solar-position'
import {
  formatClock,
  formatDuration,
  formatExampleDate,
  getSunDay,
  getSunPlan,
  litWindows,
  monthName,
  roomSunIntervals,
  sunAt,
  sunRange,
  yearlySunHours,
} from '../../lib/sun'
import type { Apartment } from '../../types/apartment'
import type { Month } from '../../types/sun'
import { RoomModel } from './room-model'
import { TimeControls } from './time-controls'
import { YearOverview } from './year-overview'
import styles from './sun-explorer.module.css'

interface SunExplorerProps {
  apartment: Apartment
}

const defaultMinute = 6 * 60
const lastMinute = minutesPerDay - 1

export function SunExplorer({ apartment }: SunExplorerProps) {
  const [month, setMonth] = useState<Month>(6)
  const [room, setRoom] = useState('all')
  const [minute, setMinute] = useState(defaultMinute)
  const [playing, setPlaying] = useState(false)
  const isPlaying = playing && minute < lastMinute

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      setMinute((current) => Math.min(current + 10, lastMinute))
    }, 120)
    return () => window.clearInterval(timer)
  }, [isPlaying])

  const plan = getSunPlan(apartment)
  const selected = plan.rooms.find((item) => item.label === room)
  const rooms = useMemo(() => (selected ? [selected] : plan.rooms), [plan, selected])
  const sun = sunAt(month, minute)
  const lit = litWindows(apartment, rooms, month, sun)
  const sunny = rooms.filter((item) => item.windows.some((opening) => lit.has(opening)))
  const day = getSunDay(month)
  const time = formatClock(minute)
  const windowless = selected && selected.windows.length === 0
  const intervals = roomSunIntervals(apartment, month, rooms)

  const { bars, maxHours } = useMemo(() => {
    const all = yearlySunHours(apartment, plan.rooms)
    const values = rooms === plan.rooms ? all : yearlySunHours(apartment, rooms)
    return {
      maxHours: Math.max(...all.map((item) => item.hours)),
      bars: values.map((item) => ({
        ...item,
        shortLabel: monthName(item.month, 'short'),
        longLabel: monthName(item.month),
        valueLabel: formatDuration(item.hours),
      })),
    }
  }, [apartment, plan, rooms])

  function togglePlay() {
    if (minute >= lastMinute) setMinute(defaultMinute)
    setPlaying(!isPlaying)
  }

  const sunnyNames = sunny.map((item) => item.label.toLowerCase()).join(', ')
  let status = 'Ingen direkte sol akkurat nå'
  if (windowless) status = `${selected.label} har ikke vindu`
  else if (sun.altitude <= 0) status = 'Solen er under horisonten'
  else if (sunny.length > 2) {
    // Keep the timeline still while the light moves across a larger apartment.
    const outdoor = sunny.find((item) => item.outdoor)
    const indoors = sunny.filter((item) => !item.outdoor).length
    status = `Sol nå · ${indoors} rom${outdoor ? ` og ${outdoor.label.toLowerCase()}` : ''}`
  } else if (sunny.length) status = `Sol nå · ${sunnyNames}`

  const overview = (
    <YearOverview
      title={formatExampleDate(month)}
      bars={bars}
      maxHours={maxHours}
      selectedMonth={month}
      onSelect={setMonth}
    />
  )
  const period = intervals.length ? `Mulig sol kl. ${sunRange(intervals)}` : 'Ingen direkte sol denne dagen'

  return (
    <div className={styles.explorer}>
      <div className={styles.plan}>
        <RoomModel apartment={apartment} plan={plan} selected={selected} sun={sun} lit={lit} />
        <div className={styles.legend}>
          <span>
            <span className={styles.swatch} /> Mulig direkte sol
          </span>
          <span className={styles.compass}>
            Stue mot {facingLabels[apartment.facing]}
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <path
                transform={`rotate(${-facingAzimuth[apartment.facing]} 16 16)`}
                d="M16 1 25 26 16 21 7 26Z"
              />
            </svg>
            N
          </span>
        </div>
      </div>
      <div className={styles.panel}>
        <div className={styles.heading}>
          <h2>Følg solen hjem</h2>
          <div className={styles.pickers}>
            <select
              aria-label="Velg måned"
              value={month}
              onChange={(event) => setMonth(Number(event.target.value) as Month)}
            >
              {bars.map((bar) => (
                <option key={bar.month} value={bar.month}>
                  {formatExampleDate(bar.month)}
                </option>
              ))}
            </select>
            <select aria-label="Velg rom" value={room} onChange={(event) => setRoom(event.target.value)}>
              <option value="all">Alle rom</option>
              {plan.rooms.map((item) => (
                <option key={item.label}>{item.label}</option>
              ))}
            </select>
          </div>
        </div>
        <div className={styles.controls}>
          <TimeControls
            minute={minute}
            lastMinute={lastMinute}
            isPlaying={isPlaying}
            onMinuteChange={(value) => {
              setPlaying(false)
              setMinute(value)
            }}
            onTogglePlay={togglePlay}
          />
          <div className={styles.status} aria-live={isPlaying ? 'off' : 'polite'}>
            <strong title={sunny.length > 2 ? sunnyNames : undefined}>{status}</strong>
            <p className={styles.mobile}>{period}</p>
          </div>
          <div className={styles.mobile}>{overview}</div>
          <details className={styles.note}>
            <summary>
              <span className={styles.mobile}>Om solvisningen · Eksempeldata</span>
              <span className={styles.desktop}>Soltider og detaljer</span>
            </summary>
            <div className={styles.details}>
              <div className={styles.desktop}>
                <strong>{period}</strong>
                <p>Stue mot {facingLabels[apartment.facing]} · Eksempeldata</p>
                {overview}
              </div>
              <p className={styles.events}>
                <span>Soloppgang {day.sunriseMinute === null ? '–' : formatClock(day.sunriseMinute)}</span>
                <span>Solnedgang {day.sunsetMinute === null ? '–' : formatClock(day.sunsetMinute)}</span>
              </p>
              <p>
                Vi viser hvordan sola kan treffe vinduene på en klar dag i Oslo. Rommene følger plantegningen.
                Vi bruker himmelretningen og uteplassen fra boliginfoen der tegningen avviker.
              </p>
              <p>
                Soltimene i stua følger boligens eksempeltall for juni og desember. Vi anslår resten av året
                ut fra disse og solas bane. Modellen tar ikke hensyn til skygge fra terreng eller nabobygg.
              </p>
              <p>
                Med alle rom valgt teller vi tiden med sol minst ett sted. Hvis flere rom får sol samtidig,
                teller tiden bare én gang.
              </p>
              {sun.altitude > 0 && (
                <p>
                  Kl. {time} står sola i {facingLabels[nearestFacing(sun.azimuth)]},{' '}
                  {Math.round(sun.altitude)}° over horisonten.
                </p>
              )}
            </div>
          </details>
        </div>
      </div>
    </div>
  )
}
