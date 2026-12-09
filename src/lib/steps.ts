export interface FlowStep {
  label: string
  path: string
  numbered: boolean // Start is shown as a step, but without a number
}

// The linear flow. One screen per step; apartment and sun pages are side trips inside Utforsk.
export const flowSteps: FlowStep[] = [
  { label: 'Start', path: '/', numbered: false },
  { label: 'Utforsk', path: '/boliger', numbered: true },
  { label: 'Ranger', path: '/sammenlign', numbered: true },
  { label: 'Send', path: '/send', numbered: true },
  { label: 'Kvittering', path: '/kvittering', numbered: true },
]

export function getCurrentStep(pathname: string): number {
  if (pathname === '/') return 0
  const index = flowSteps.findIndex(
    (step) => step.path !== '/' && (pathname === step.path || pathname.startsWith(`${step.path}/`)),
  )
  return Math.max(0, index)
}

export function getNextStep(pathname: string): FlowStep | undefined {
  return flowSteps[getCurrentStep(pathname) + 1]
}

// Where the back arrow goes when there is no browser history (e.g. a shared link).
export function getBackFallback(pathname: string): string {
  const current = flowSteps[getCurrentStep(pathname)]
  if (pathname !== current.path) return current.path // side trip: back to the step itself
  return flowSteps[Math.max(0, getCurrentStep(pathname) - 1)].path
}
