import type { ReactElement } from 'react'
import { ApartmentDetailScreen } from '../screens/apartment-detail-screen'
import { ApartmentListScreen } from '../screens/apartment-list-screen'
import { FavoritesScreen } from '../screens/favorites-screen'
import { ProjectOverviewScreen } from '../screens/project-overview-screen'
import { RankingScreen } from '../screens/ranking-screen'

interface AppRoute {
  path: string // URL segments in Norwegian, e.g. /boliger
  element: ReactElement
}

// One line per screen. Add your screen here and nothing else in this file.
export const routes: AppRoute[] = [
  { path: '/', element: <ProjectOverviewScreen /> },
  { path: '/boliger', element: <ApartmentListScreen /> },
  { path: '/boliger/:apartmentId', element: <ApartmentDetailScreen /> },
  { path: '/favoritter', element: <FavoritesScreen /> },
  { path: '/sammenlign', element: <RankingScreen /> },
]
