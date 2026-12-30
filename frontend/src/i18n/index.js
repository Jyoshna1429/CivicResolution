
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { LANGUAGES } from './languages'

const files = import.meta.glob('./locales/*.json', {
    eager: true
})

const resources = Object.fromEntries(
    Object.entries(files).map(([path, mod]) => {
        const code = path.match(/\/([\w-]+)\.json$/)?.[1]

        return [
            code,
            { translation: mod.default }
        ]
    })
)

// Normalize regional language codes such as en-US to en
const normalizeLanguage = (lng = 'en') => {
    const normalized = lng.toLowerCase()

    return (
        LANGUAGES.find(
            l => l.code.toLowerCase() === normalized
        ) ||
        LANGUAGES.find(
            l => l.code.toLowerCase() === normalized.split('-')[0]
        )
    )?.code || 'en'
}

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,

        fallbackLng: 'en',

        supportedLngs: LANGUAGES.map(l => l.code),

        load: 'languageOnly',

        nonExplicitSupportedLngs: true,

        cleanCode: true,

        defaultNS: 'translation',

        interpolation: {
            escapeValue: false
        },

        detection: {
            order: ['localStorage', 'navigator'],
            caches: ['localStorage']
        }
    })

const apply = (lng) => {
    const code = normalizeLanguage(lng)

    const lang = LANGUAGES.find(l => l.code === code)

    document.documentElement.lang = code
    document.documentElement.dir = lang?.dir ?? 'ltr'
}

i18n.on('initialized', () => {
    apply(i18n.resolvedLanguage || i18n.language)
})

i18n.on('languageChanged', apply)

export default i18n
