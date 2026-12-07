import type { ReactElement } from 'react'
import { Navigate } from 'react-router'
import { ApartmentDetailScreen } from '../screens/apartment-detail-screen'
import { ApartmentListScreen } from '../screens/apartment-list-screen'

interface AppRoute {
  path: string // URL segments in Norwegian, e.g. /boliger
  element: ReactElement
}

// One line per screen. Add your screen here and nothing else in this file.
export const routes: AppRoute[] = [
  { path: '/', element: <Navigate to="/boliger" replace /> },
  { path: '/boliger', element: <ApartmentListScreen /> },
  { path: '/boliger/:apartmentId', element: <ApartmentDetailScreen /> },
]
