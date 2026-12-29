import { useCallback, useEffect, useRef, useState } from 'react'

const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null

export default function useSpeechToText({ lang, onText }) {
    const recRef = useRef(null)
    const onTextRef = useRef(onText)
    const [listening, setListening] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => { onTextRef.current = onText })
    useEffect(() => () => recRef.current?.abort(), [])

    const stop = useCallback(() => recRef.current?.stop(), [])

    const start = useCallback(() => {
        if (!SR || !lang) return
        setError(null)
        const rec = new SR()
        rec.lang = lang
        rec.continuous = true
        rec.interimResults = false
        rec.onresult = (e) => {
            for (let i = e.resultIndex; i < e.results.length; i++) {
                if (e.results[i].isFinal) onTextRef.current(e.results[i][0].transcript.trim())
            }
        }
        rec.onerror = (e) => {
            if (e.error === 'not-allowed' || e.error === 'service-not-allowed') setError('denied')
            else if (e.error === 'language-not-supported') setError('noLanguage')
            else setError('failed')
        }
        rec.onend = () => setListening(false)
        recRef.current = rec
        try {
            rec.start()
            setListening(true)
        } catch {
            setError('failed')
        }
    }, [lang])

    return { supported: Boolean(SR), listening, error, start, stop }
}