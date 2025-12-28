import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { getRouter } from './router'
import './config/firebase' // Initialize Firebase Analytics
import './styles.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found')
}

try {
  const router = getRouter()
  const root = createRoot(rootElement)
  root.render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  )
} catch (error) {
  console.error('Error rendering app:', error)
  if (rootElement) {
    rootElement.innerHTML = `
      <div style="padding: 20px; color: white;">
        <h1>Error loading application</h1>
        <p>${error instanceof Error ? error.message : 'Unknown error'}</p>
        <p>Check the console for more details.</p>
      </div>
    `
  }
}

