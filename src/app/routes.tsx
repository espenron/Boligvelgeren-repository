import type { ReactElement } from 'react'
import { Navigate } from 'react-router'
import { ApartmentDetailScreen } from '../screens/apartment-detail-screen'
import { ApartmentListScreen } from '../screens/apartment-list-screen'
import { ProjectOverviewScreen } from '../screens/project-overview-screen'
import { RankingScreen } from '../screens/ranking-screen'
import { ReceiptScreen } from '../screens/receipt-screen'
import { SubmitScreen } from '../screens/submit-screen'
import { SunScreen } from '../screens/sun-screen'

interface AppRoute {
  path: string // URL segments in Norwegian, e.g. /boliger
  element: ReactElement
}

// One line per screen, in the order of the steps (see lib/steps.ts and DESIGN.md).
export const routes: AppRoute[] = [
  { path: '/', element: <ProjectOverviewScreen /> }, // Start
  { path: '/boliger', element: <ApartmentListScreen /> }, // 1 Utforsk
  { path: '/boliger/:apartmentId', element: <ApartmentDetailScreen /> }, // side trip in Utforsk
  { path: '/boliger/:apartmentId/sol', element: <SunScreen /> }, // side trip in Utforsk
  { path: '/ranger', element: <RankingScreen /> }, // 2 Ranger
  { path: '/send', element: <SubmitScreen /> }, // 3 Send
  { path: '/kvittering', element: <ReceiptScreen /> }, // 4 Kvittering
  // Old links from earlier test rounds go to Utforsk or the updated step.
  { path: '/sammenlign', element: <Navigate to="/ranger" replace /> },
  { path: '/bygget', element: <Navigate to="/boliger" replace /> },
  { path: '/boliger/filter', element: <Navigate to="/boliger" replace /> },
  { path: '/favoritter', element: <Navigate to="/boliger" replace /> },
  { path: '*', element: <Navigate to="/" replace /> }, // unknown links go to Start
]
