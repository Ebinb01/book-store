import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContextShare from './ContextAPI/ContextShare.jsx'
import RouteGuard from './ContextAPI/RouteGuard.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId="989688208658-s5n5tdue6v332vb4s2p465k98mo2cgnq.apps.googleusercontent.com">
        <ContextShare>
          <RouteGuard>
            <App />
          </RouteGuard>
        </ContextShare>
      </GoogleOAuthProvider>;
      
    </BrowserRouter>
  </StrictMode>,
)
