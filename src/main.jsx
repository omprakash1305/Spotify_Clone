import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import PlayerContextprovider from './Context/PlayerContext.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <PlayerContextprovider>
       <App />
    </PlayerContextprovider>
    </BrowserRouter>
   
  </StrictMode>,
)
