import { matchPath, resolvePath } from 'react-router'

export const flowSteps = [
  { label: 'Utforsk', path: '/boliger' },
  { label: 'Favoritter', path: '/favoritter' },
  { label: 'Ranger', path: '/sammenlign' },
  { label: 'Send', path: '/send' },
  { label: 'Kvittering', path: '/kvittering' },
]

export function getCurrentStep(pathname: string) {
  // Project, building and apartment detail pages all belong to exploration.
  return Math.max(
    0,
    flowSteps.findIndex((step) => matchPath(step.path, pathname)),
  )
}

export function getBackFallback(pathname: string) {
  const current = getCurrentStep(pathname)
  return current > 0 ? flowSteps[current - 1].path : resolvePath('..', pathname).pathname
}
