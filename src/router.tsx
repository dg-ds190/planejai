import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from './components/shade/button.tsx/layout/rootlayout'
import { SimulationFormPage } from './pages/SimulationFormPage'
import { SimulationResultsPage } from './pages/SimulationResultsPage'
import { SimulationHistoryPage } from './pages/SimulationHistoryPage'

export const router = createBrowserRouter([
  {
    element:<RootLayout/>,
    children: [
      {
        path: '/',
        element:<SimulationFormPage />,
        
      },
      {
  path: '/resultado/:id',
  element: <SimulationResultsPage />,
},
      {
        path: '/historico',
        element:<SimulationHistoryPage/>
      },
    ],
  },
])  