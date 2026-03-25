import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Componentone from './component/componentone.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Componentone/>
  </StrictMode>,
)
