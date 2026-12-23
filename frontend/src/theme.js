import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
    palette: {
        primary: { main: '#0F2A6B', contrastText: '#FFFFFF' },
        secondary: { main: '#FF9933', contrastText: '#0F2A6B' },
        background: { default: '#F3F5FA' },
        text: { primary: '#1F2937', secondary: '#4B5563' },
    },
    shape: { borderRadius: 8 },
    typography: {
        fontFamily: '"Noto Sans", system-ui, sans-serif',
        button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
        MuiButton: { defaultProps: { disableElevation: true } },
    },
})