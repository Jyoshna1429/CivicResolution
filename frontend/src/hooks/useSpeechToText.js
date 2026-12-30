
import { useCallback, useEffect, useRef, useState } from 'react'

function getSpeechRecognition() {
    if (typeof window === 'undefined') return null

    return (
        window.SpeechRecognition ||
        window.webkitSpeechRecognition ||
        null
    )
}

export default function useSpeechToText({ lang, onText }) {
    const recRef = useRef(null)
    const onTextRef = useRef(onText)

    const [listening, setListening] = useState(false)
    const [error, setError] = useState(null)

    // Keep the latest callback
    useEffect(() => {
        onTextRef.current = onText
    }, [onText])

    // Stop recognition when component unmounts
    useEffect(() => {
        return () => {
            const rec = recRef.current
            recRef.current = null

            if (rec) {
                rec.onresult = null
                rec.onend = null
                rec.onerror = null

                try {
                    rec.abort()
                } catch {
                    // Recognition may already have stopped
                }
            }
        }
    }, [])

    const stop = useCallback(() => {
        const rec = recRef.current

        if (!rec) return

        try {
            rec.stop()
        } catch {
            setListening(false)
        }
    }, [])

    const start = useCallback(() => {
        const SR = getSpeechRecognition()

        if (!SR) {
            setError('unsupported')
            return
        }

        if (!lang) {
            setError('noLanguage')
            return
        }

        // Prevent multiple recognition sessions
        if (recRef.current) return

        setError(null)

        try {
            const rec = new SR()

            rec.lang = lang
            rec.continuous = true
            rec.interimResults = false
            rec.maxAlternatives = 1

            rec.onstart = () => {
                setListening(true)
            }

            rec.onresult = (event) => {
                for (
                    let i = event.resultIndex;
                    i < event.results.length;
                    i++
                ) {
                    if (event.results[i].isFinal) {
                        const transcript =
                            event.results[i][0].transcript.trim()

                        if (transcript) {
                            onTextRef.current(transcript)
                        }
                    }
                }
            }

            rec.onerror = (event) => {
                console.error(
                    'Speech recognition error:',
                    event.error,
                    event.message
                )

                switch (event.error) {
                    case 'not-allowed':
                    case 'service-not-allowed':
                        setError('denied')
                        break

                    case 'language-not-supported':
                        setError('noLanguage')
                        break

                    case 'audio-capture':
                        setError('noMicrophone')
                        break

                    case 'network':
                        setError('network')
                        break

                    case 'no-speech':
                        // No speech detected; allow another attempt
                        break

                    case 'aborted':
                        break

                    default:
                        setError('failed')
                }
            }

            rec.onend = () => {
                if (recRef.current === rec) {
                    recRef.current = null
                }

                setListening(false)
            }

            recRef.current = rec

            // Must be called from the user's click event
            rec.start()

        } catch (err) {
            console.error('Could not start speech recognition:', err)

            recRef.current = null
            setListening(false)
            setError('failed')
        }
    }, [lang])

    return {
        supported: Boolean(getSpeechRecognition()),
        listening,
        error,
        start,
        stop
    }
}
