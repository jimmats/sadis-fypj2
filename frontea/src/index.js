import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { OwnIDInit } from '@ownid/react';
import { Toaster } from 'react-hot-toast'
import { SidebarProvider } from './context/SidebarContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  <BrowserRouter>
  <Toaster />
  <OwnIDInit
        config={{ appId: 'cj7t1l31gzclk4' }}
      />
    <ThemeProvider>
  <SidebarProvider>
    <App />
  </SidebarProvider>
  </ThemeProvider>
  </BrowserRouter>
  </React.StrictMode>,
)
