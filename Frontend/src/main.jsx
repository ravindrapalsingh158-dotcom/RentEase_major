import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { UserProvider } from './Context/UserContext.jsx'
import '@fortawesome/fontawesome-free/css/all.min.css';

import { ToastContainer} from 'react-toastify';
import { GetOwnerDetailsProvider } from './Context/GetOwnerPhone.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <GetOwnerDetailsProvider >
          <App />
          <ToastContainer />
        </GetOwnerDetailsProvider>
      </UserProvider>
    </BrowserRouter>
  </StrictMode>
);
