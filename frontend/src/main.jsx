import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles'
import App from './App.jsx'
import { theme } from './theme'
import './index.css'
import './i18n'
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <StyledEngineProvider enableCssLayer>
            <ThemeProvider theme={theme}>
                <App />
            </ThemeProvider>
        </StyledEngineProvider>
    </StrictMode>
)