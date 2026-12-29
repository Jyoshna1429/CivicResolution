import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { LANGUAGES } from './languages'

const files = import.meta.glob('./locales/*.json', { eager: true })
const resources = Object.fromEntries(
    Object.entries(files).map(([path, mod]) => [
        path.match(/\/([\w-]+)\.json$/)[1],
        { translation: mod.default },
    ])
)

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        supportedLngs: LANGUAGES.map((l) => l.code),
        interpolation: { escapeValue: false },
        detection: { order: ['localStorage', 'navigator'], caches: ['localStorage'] },
    })

const apply = (lng) => {
    const lang = LANGUAGES.find((l) => l.code === lng)
    document.documentElement.lang = lng || 'en'
    document.documentElement.dir = lang?.dir ?? 'ltr'
}
apply(i18n.resolvedLanguage)
i18n.on('languageChanged', apply)

export default i18n