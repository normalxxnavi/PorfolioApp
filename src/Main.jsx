import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from '@/components/ThemeProvider'
import { LanguageProvider } from '@/i18n/LanguageProvider'
import { TooltipProvider } from '@/components/ui/Tooltip'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system" storageKey="portfolio-theme">
      <LanguageProvider defaultLang="es" storageKey="portfolio-lang">
        <TooltipProvider delayDuration={200}>
          <App />
        </TooltipProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
)
