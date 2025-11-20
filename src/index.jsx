import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './main.css'
import './service-worker-registration'

createRoot(document.getElementById('root')).render(<App />)
