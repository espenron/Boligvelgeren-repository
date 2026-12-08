const minutesPerHour = 60
const minutesPerDay = 24 * minutesPerHour

const dateFormatter = new Intl.DateTimeFormat('nb-NO', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Europe/Oslo',
})

const timeFormatter = new Intl.DateTimeFormat('nb-NO', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Europe/Oslo',
})

export function formatDeadline(deadline: Date): string {
  return `${dateFormatter.format(deadline)} kl. ${timeFormatter.format(deadline)}`
}

export function formatTimeLeft(milliseconds: number): string {
  if (milliseconds <= 0) return 'Eksempelfristen har gått ut.'
  if (milliseconds < 60_000) return 'Under ett minutt igjen'

  const totalMinutes = Math.floor(milliseconds / 60_000)
  const days = Math.floor(totalMinutes / minutesPerDay)
  const hours = Math.floor((totalMinutes % minutesPerDay) / minutesPerHour)
  const minutes = totalMinutes % minutesPerHour

  return `${days ? `${days} ${days === 1 ? 'dag' : 'dager'}, ` : ''}${hours} t ${minutes} min igjen`
}
