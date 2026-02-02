import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import DashboardComp from './form'

import AppComp from './navbar'
import { BrowserRouter } from 'react-router'
import RouterComp from './router'


createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
          <RouterComp/>
      </BrowserRouter>
  </StrictMode>,
)
