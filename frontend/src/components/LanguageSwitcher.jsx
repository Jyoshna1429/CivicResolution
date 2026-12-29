import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '../i18n/languages'

export default function LanguageSwitcher() {
    const { t, i18n } = useTranslation()
    const available = LANGUAGES.filter((l) => i18n.hasResourceBundle(l.code, 'translation'))

    return (
        <>
            <label htmlFor="ui-language" className="sr-only">{t('common.language')}</label>
            <select
                id="ui-language"
                value={i18n.resolvedLanguage}
                onChange={(e) => i18n.changeLanguage(e.target.value)}
                className="h-8 cursor-pointer rounded border border-white/40 bg-transparent px-2 text-xs text-white"
            >
                {available.map((l) => (
                    <option key={l.code} value={l.code} lang={l.code} className="text-gray-900">
                        {l.native}
                    </option>
                ))}
            </select>
        </>
    )
}