import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { useTranslation } from 'react-i18next'
import { Skeleton } from '@mui/material'
import WarningAmber from '@mui/icons-material/WarningAmber'
import Mic from '@mui/icons-material/Mic'
import Stop from '@mui/icons-material/Stop'
import { complaintApi } from '../api'
import { CATEGORIES, DEPARTMENTS, DEPARTMENT_FOR, PRIORITIES } from '../constants/complaint'
import useDebounce from '../hooks/useDebounce'
import useSpeechToText from '../hooks/useSpeechToText'
import { LANGUAGES } from '../i18n/languages'
import LocationPicker from '../components/LocationPicker'
import StatusChip from '../components/StatusChip'
import { SERVICE_AREA } from '../config'
import { isInsideServiceArea } from '../utils/geo'
const schema = z.object({
    description: z.string().trim().min(20, 'Please describe the problem in at least 20 characters'),
    category: z.string().min(1, 'Choose a category'),
    department: z.string().min(1, 'Choose a department'),
    priority: z.enum(['LOW', 'MEDIUM', 'HIGH']),
    location: z
        .object({ lat: z.number(), lng: z.number() })
        .nullable()
        .refine((v) => v !== null, 'Mark the location on the map')
        .refine(
            (v) => v === null || isInsideServiceArea(v),
            `This location is outside ${SERVICE_AREA.name}'s service area. Please mark a place inside it.`
        ),
})

const field = 'h-[42px] w-full rounded-lg border-[1.5px] border-slate-400 bg-white px-3 text-sm text-gray-800'
const label = 'mb-1 block text-[13px] font-semibold text-slate-700'
const errText = 'mt-1 text-[13px] font-medium text-red-800'

function Section({ n, title, children }) {
    return (
        <section className="rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
            <h2 className="mb-3 flex items-center gap-2.5 text-lg font-bold text-navy-700">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy-700 text-sm text-white">{n}</span>
                {title}
            </h2>
            {children}
        </section>
    )
}

export default function ReportComplaint() {
    const navigate = useNavigate()
    const { t, i18n } = useTranslation()

    const {
        register, handleSubmit, watch, setValue, getValues,
        formState: { errors, dirtyFields, isSubmitting },
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues: { description: '', category: '', department: '', priority: 'MEDIUM', location: null },
    })

    const description = watch('description')
    const location = watch('location')
    const debounced = useDebounce(description, 700)

    const [suggestion, setSuggestion] = useState(null)
    const [similar, setSimilar] = useState([])
    const [dismissed, setDismissed] = useState(null)
    const [aiLoading, setAiLoading] = useState(false)
    const [preview, setPreview] = useState(null)

    // Voice typing

    const [speechLang, setSpeechLang] = useState(
        i18n.resolvedLanguage || i18n.language || 'en'
    )

    useEffect(() => {
        setSpeechLang(
            i18n.resolvedLanguage || i18n.language || 'en'
        )
    }, [i18n.resolvedLanguage, i18n.language])

// Match both en and en-US, hi and hi-IN, etc.
    const languageEntry =
        LANGUAGES.find(
            l => l.code.toLowerCase() === speechLang.toLowerCase()
        ) ||
        LANGUAGES.find(
            l => l.code.toLowerCase().split('-')[0] ===
                speechLang.toLowerCase().split('-')[0]
        )

    const speechCode = languageEntry?.speech ?? null

    const mic = useSpeechToText({
        lang: speechCode,
        onText: (txt) =>
            setValue('description', `${getValues('description')} ${txt}`.trim(), {
                shouldDirty: true,
                shouldValidate: true,
            }),
    })
    const micMessage = !mic.supported
        ? t('report.mic.unsupported')
        : !speechCode
            ? t('report.mic.noLanguage')
            : mic.listening
                ? t('report.mic.listening')
                : mic.error
                    ? t(`report.mic.${mic.error}`)
                    : ''

    useEffect(() => {
        if (!debounced || debounced.trim().length < 15) {
            setSuggestion(null)
            setSimilar([])
            return
        }
        let cancelled = false
        setAiLoading(true)
        const payload = {
            description: debounced,
            lat: location?.lat,
            lng: location?.lng,
            language: i18n.resolvedLanguage,
        }
        Promise.all([complaintApi.suggest(payload), complaintApi.findSimilar(payload)])
            .then(([s, sim]) => {
                if (cancelled) return
                setSuggestion(s)
                setSimilar(sim)
                // AI only fills fields the person has not changed by hand
                if (!dirtyFields.category) setValue('category', s.category)
                if (!dirtyFields.department) setValue('department', s.department)
                if (!dirtyFields.priority) setValue('priority', s.priority)
            })
            .catch((err) => console.error('AI suggestion failed:', err))
            .finally(() => !cancelled && setAiLoading(false))
        return () => { cancelled = true }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debounced, location?.lat, location?.lng])

    const categoryReg = register('category')
    const photoReg = register('photo')
    const duplicate = similar.find((s) => s.id !== dismissed)

    const addSupport = async () => {
        await complaintApi.addSupport(duplicate.id)
        toast.success(`Your support was added to ${duplicate.id}`)
        navigate('/')
    }

    const onSubmit = async (v) => {
        try {
            const { id } = await complaintApi.create({
                description: v.description.trim(),
                category: v.category,
                department: v.department,
                priority: v.priority,
                lat: v.location.lat,
                lng: v.location.lng,
                language: i18n.resolvedLanguage,
                photo: v.photo?.[0] ?? null,
            })
            toast.success(`Complaint ${id} submitted`)
            navigate('/')
        } catch {
            toast.error('Could not submit your complaint. Please try again.')
        }
    }

    return (
        <div className="mx-auto max-w-6xl">
            <h1 className="text-2xl font-bold text-navy-700">{t('report.title')}</h1>
            <p className="mb-6 mt-1 text-gray-600">{t('report.subtitle')}</p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-wrap items-start gap-6">
                <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">

                    <Section n={1} title={t('report.describeTitle')}>
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                            <label htmlFor="description" className={`${label} mb-0`}>{t('report.describeLabel')}</label>
                            <div className="flex flex-wrap items-center gap-2">
                                <label htmlFor="speech-lang" className="sr-only">{t('report.mic.language')}</label>
                                <select
                                    id="speech-lang"
                                    value={speechLang}
                                    onChange={(e) => setSpeechLang(e.target.value)}
                                    className="h-10 rounded-lg border-[1.5px] border-slate-400 bg-white px-2 text-[13px]"
                                >
                                    {LANGUAGES.map((l) => (
                                        <option key={l.code} value={l.code} disabled={!l.speech}>{l.native}</option>
                                    ))}
                                </select>
                                <button
                                    type="button"
                                    onClick={mic.listening ? mic.stop : mic.start}
                                    disabled={!mic.supported || !speechCode}
                                    aria-pressed={mic.listening}
                                    className={`inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-[13px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 ${
                                        mic.listening ? 'animate-pulse bg-red-800' : 'bg-navy-700'
                                    }`}
                                >
                                    {mic.listening ? <Stop fontSize="small" /> : <Mic fontSize="small" />}
                                    {mic.listening ? t('report.mic.stop') : t('report.mic.start')}
                                </button>
                            </div>
                        </div>
                        <textarea
                            id="description"
                            rows={4}
                            {...register('description')}
                            placeholder={t('report.placeholder')}
                            className="w-full rounded-lg border-[1.5px] border-slate-400 p-3 text-sm"
                        />
                        <p role="status" aria-live="polite" className="mt-1 text-[13px] text-gray-600">{micMessage}</p>
                        <div className="flex justify-between">
                            {errors.description ? <p role="alert" className={errText}>{errors.description.message}</p> : <span />}
                            <span className="mt-1 text-xs text-gray-600">{description.length} characters</span>
                        </div>
                    </Section>

                    <Section n={2} title={t('report.photoTitle')}>
                        <input
                            type="file"
                            accept="image/*"
                            aria-label="Photo of the problem"
                            {...photoReg}
                            onChange={(e) => {
                                photoReg.onChange(e)
                                const f = e.target.files?.[0]
                                setPreview(f ? URL.createObjectURL(f) : null)
                            }}
                            className="block w-full text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-navy-700 file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-white"
                        />
                        {errors.photo && <p role="alert" className={errText}>{errors.photo.message}</p>}
                        {preview && <img src={preview} alt="Preview of your photo" className="mt-3 max-h-56 rounded-[10px] object-cover" />}
                    </Section>

                    <Section n={3} title={t('report.locationTitle')}>
                        <LocationPicker
                            value={location}
                            onChange={(v) => setValue('location', v, { shouldValidate: true })}
                        />
                        {errors.location && <p role="alert" className={errText}>{errors.location.message}</p>}
                    </Section>

                    <div className="flex flex-wrap gap-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="min-h-12 cursor-pointer rounded-[10px] bg-saffron-500 px-7 text-base font-bold text-navy-700 disabled:opacity-60"
                        >
                            {isSubmitting ? t('report.submitting') : t('report.submit')}
                        </button>
                        <Link
                            to="/"
                            className="inline-flex min-h-12 items-center rounded-[10px] border-[1.5px] border-navy-700 px-6 text-base font-semibold text-navy-700 no-underline"
                        >
                            {t('report.cancel')}
                        </Link>
                    </div>
                </div>

                <aside className="min-w-0 flex-[1_1_340px] rounded-xl border border-slate-200 bg-white px-5 py-[18px] lg:sticky lg:top-4">
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-lg font-bold text-navy-700">AI review</h2>
                        <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-semibold text-gray-800">
              Suggestions only, you decide
            </span>
                    </div>
                    <p className="mb-4 text-[13px] text-gray-600" aria-live="polite">
                        {aiLoading
                            ? 'Reading your description…'
                            : suggestion
                                ? 'Check these and change anything that is not right.'
                                : 'Start describing the problem and we will suggest a category, department and priority.'}
                    </p>

                    {aiLoading && <Skeleton variant="rounded" height={90} className="mb-4" />}

                    <div className="flex flex-col gap-3.5">
                        <div>
                            <label htmlFor="category" className={label}>Category</label>
                            <select
                                id="category"
                                {...categoryReg}
                                onChange={(e) => {
                                    categoryReg.onChange(e)
                                    if (!dirtyFields.department) setValue('department', DEPARTMENT_FOR[e.target.value] ?? '')
                                }}
                                className={field}
                            >
                                <option value="">Choose a category</option>
                                {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.value}</option>)}
                            </select>
                            {suggestion && <p className="mt-1 text-xs text-gray-600">{Math.round(suggestion.confidence * 100)}% match</p>}
                            {errors.category && <p role="alert" className={errText}>{errors.category.message}</p>}
                        </div>

                        <div>
                            <label htmlFor="department" className={label}>Sent to department</label>
                            <select id="department" {...register('department')} className={field}>
                                <option value="">Choose a department</option>
                                {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                            </select>
                            {suggestion && <p className="mt-1 text-xs text-gray-600">Auto-routed from the category</p>}
                            {errors.department && <p role="alert" className={errText}>{errors.department.message}</p>}
                        </div>

                        <div>
                            <label htmlFor="priority" className={label}>Priority</label>
                            <select id="priority" {...register('priority')} className={field}>
                                {PRIORITIES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                            </select>
                            {suggestion && <p className="mt-1 text-xs text-gray-600">{suggestion.priorityReason}</p>}
                        </div>
                    </div>

                    {duplicate && (
                        <div role="alert" className="mt-5 flex gap-3.5 rounded-[10px] border-[1.5px] border-amber-500 bg-amber-100 p-3.5 text-amber-900">
                            <WarningAmber className="shrink-0" />
                            <div>
                                <div className="text-[15px] font-bold">Similar complaint found {duplicate.distanceM} m away</div>
                                <div className="mb-2.5 mt-1 text-sm leading-snug">
                                    {duplicate.id} · {duplicate.title}
                                </div>
                                <div className="mb-2.5"><StatusChip status={duplicate.status} /></div>
                                <p className="mb-2.5 text-sm">Adding your support helps it get fixed sooner.</p>
                                <div className="flex flex-wrap gap-2.5">
                                    <button type="button" onClick={addSupport}
                                            className="min-h-10 cursor-pointer rounded-lg bg-navy-700 px-4 text-sm font-semibold text-white">
                                        Add my support
                                    </button>
                                    <button type="button" onClick={() => setDismissed(duplicate.id)}
                                            className="min-h-10 cursor-pointer rounded-lg border-[1.5px] border-navy-700 bg-white px-4 text-sm font-semibold text-navy-700">
                                        This is a different issue
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </aside>
            </form>
        </div>
    )
}