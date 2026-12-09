import type { ReactElement } from 'react'
import { Navigate } from 'react-router'
import { ApartmentDetailScreen } from '../screens/apartment-detail-screen'
import { ApartmentListScreen } from '../screens/apartment-list-screen'
import { BuildingScreen } from '../screens/building-screen'
import { FavoritesScreen } from '../screens/favorites-screen'
import { ProjectOverviewScreen } from '../screens/project-overview-screen'
import { RankingScreen } from '../screens/ranking-screen'
import { ReceiptScreen } from '../screens/receipt-screen'
import { SubmitScreen } from '../screens/submit-screen'
import { SunScreen } from '../screens/sun-screen'

interface AppRoute {
  path: string // URL segments in Norwegian, e.g. /boliger
  element: ReactElement
}

// One line per screen, in the order of the user flow (see DESIGN.md).
export const routes: AppRoute[] = [
  { path: '/', element: <ProjectOverviewScreen /> },
  { path: '/bygget', element: <BuildingScreen /> },
  { path: '/boliger', element: <ApartmentListScreen /> },
  { path: '/boliger/filter', element: <Navigate to="/boliger" replace /> }, // filters are now on the list
  { path: '/boliger/:apartmentId', element: <ApartmentDetailScreen /> },
  { path: '/boliger/:apartmentId/sol', element: <SunScreen /> },
  { path: '/favoritter', element: <FavoritesScreen /> },
  { path: '/sammenlign', element: <RankingScreen /> },
  { path: '/send', element: <SubmitScreen /> },
  { path: '/kvittering', element: <ReceiptScreen /> },
]
