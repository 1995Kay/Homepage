import { createBrowserRouter, Link } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout'
import BranchesPage from './pages/BranchesPage'
import HandwerkShowcasePage from './pages/HandwerkShowcasePage'
import HomePage from './pages/HomePage'
import MaintenancePage from './pages/MaintenancePage'
import BauCraftPage from './pages/demos/BauCraftPage'
import ElektroSanPage from './pages/demos/ElektroSanPage'
import WohnWerkPage from './pages/demos/WohnWerkPage'
import PracticeDemoPage from './pages/demos/PracticeDemoPage'
import { practices } from './pages/demos/practices'
import GrundschulePage from './pages/demos/GrundschulePage'
import KreativeGrundschulePage from './pages/demos/KreativeGrundschulePage'
import WaldschulePage from './pages/demos/WaldschulePage'
import CampusPage from './pages/demos/CampusPage'
import StudentenportalPage from './pages/demos/StudentenportalPage'

const router = createBrowserRouter([
  { path: '/demos/digitale-grundschule', element: <GrundschulePage /> },
  { path: '/demos/kreative-grundschule', element: <KreativeGrundschulePage /> },
  { path: '/demos/waldschule', element: <WaldschulePage /> },
  { path: '/demos/campus-lichtbogen', element: <CampusPage /> },
  { path: '/demos/studentenportal', element: <StudentenportalPage /> },
  ...practices.map((practice) => ({
    path: `/demos/${practice.slug}`,
    element: <PracticeDemoPage key={practice.slug} practice={practice} />,
  })),
  { path: '/demos/baucraft', element: <BauCraftPage /> },
  { path: '/demos/wohnwerk', element: <WohnWerkPage /> },
  { path: '/demos/elektrosan', element: <ElektroSanPage /> },
  {
    path: '/',
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'branchen', element: <BranchesPage /> },
      { path: 'branchen/handwerk', element: <HandwerkShowcasePage /> },
      { path: 'pflege', element: <MaintenancePage /> },
      {
        path: '*',
        element: (
          <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16">
            <h1 className="mb-4 text-3xl font-bold">Seite nicht gefunden</h1>
            <Link to="/" className="text-orange-400 underline">Zur Startseite</Link>
          </main>
        ),
      },
    ],
  },
])

export default router
