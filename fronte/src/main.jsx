import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import {OwnIDInit} from '@ownid/react';
import { Toaster } from 'react-hot-toast'
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { SidebarProvider } from "./context/SidebarContext.jsx";

<OwnIDInit config={{appId:'cj7t1l31gzclk4D'}}/>

ReactDOM.createRoot(document.getElementById('root')).render(
  <ThemeProvider>
  <React.StrictMode>
  <BrowserRouter>
  <SidebarProvider>
    <App />
  </SidebarProvider>
    <Toaster />
  </BrowserRouter>
  </React.StrictMode>
  </ThemeProvider>
)
