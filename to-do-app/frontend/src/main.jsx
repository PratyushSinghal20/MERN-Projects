import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style/index.css'
import { App } from './app.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>
)