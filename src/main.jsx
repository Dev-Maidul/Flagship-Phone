import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { router } from './Routes/Routs'
import CardProvider from './providers/CardProvider'
import { Toaster } from 'react-hot-toast'



createRoot(document.getElementById('root')).render(
  <StrictMode>
     <CardProvider>
     <RouterProvider router={router} />
     <Toaster position='bottom-right'/>
     </CardProvider>
  </StrictMode>,
)
