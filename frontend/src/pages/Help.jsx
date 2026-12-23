import { Link } from 'react-router-dom'

const STEPS = [
    { t: 'Report', d: 'Describe the problem, add a photo and mark the spot on the map.' },
    { t: 'We route it', d: 'It goes to the right department automatically.' },
    { t: 'Track it', d: 'Follow the progress with your complaint ID.' },
    { t: 'Rate the fix', d: 'Tell us if it was resolved properly. If not, you can reopen it.' },
]

const FAQS = [
    {
        q: 'How do I track my complaint?',
        a: 'Open My complaints and choose View details, or type your complaint ID in the Track box at the top of any page.',
    },
    {
        q: 'What if nobody responds?',
        a: 'Open the complaint and choose Send a reminder. The department is notified again.',
    },
    {
        q: 'Someone already reported the same problem. What now?',
        a: 'While you type, we show similar complaints nearby. Add your support to that complaint instead of filing a new one. More supporters help it get fixed sooner.',
    },
    {
        q: 'Do I have to choose the category myself?',
        a: 'No. We suggest a category, department and priority from your description, and you can change them before you submit.',
    },
    {
        q: 'The problem came back after it was marked resolved.',
        a: 'Rate the resolution as not satisfied. The complaint is reopened and sent back to the department.',
    },
]

export default function Help() {
    return (
        <div className="mx-auto max-w-4xl">
            <h1 className="text-2xl font-bold text-navy-700">Help</h1>
            <p className="mb-6 mt-1 text-gray-600">How CivicAI works, and who to call if you need more help.</p>

            <section className="mb-6 rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
                <h2 className="mb-4 text-lg font-bold text-navy-700">How it works</h2>
                <ol className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
                    {STEPS.map((s, i) => (
                        <li key={s.t} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-700 text-sm font-bold text-white">
                {i + 1}
              </span>
                            <div>
                                <div className="font-semibold text-gray-900">{s.t}</div>
                                <div className="text-[13px] text-gray-600">{s.d}</div>
                            </div>
                        </li>
                    ))}
                </ol>
                <Link
                    to="/complaints/new"
                    className="mt-5 inline-flex min-h-11 items-center rounded-[10px] bg-saffron-500 px-5 text-[15px] font-bold text-navy-700 no-underline"
                >
                    Report a problem
                </Link>
            </section>

            <section className="mb-6 rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
                <h2 className="mb-3 text-lg font-bold text-navy-700">Common questions</h2>
                <div className="divide-y divide-slate-200">
                    {FAQS.map((f) => (
                        <details key={f.q} className="group py-3">
                            <summary className="cursor-pointer list-none font-semibold text-gray-900 marker:hidden">
                                <span className="mr-2 inline-block text-navy-700 transition-transform group-open:rotate-90">▸</span>
                                {f.q}
                            </summary>
                            <p className="mb-0 mt-2 pl-5 text-[15px] leading-relaxed text-gray-700">{f.a}</p>
                        </details>
                    ))}
                </div>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white px-5 py-[18px]">
                <h2 className="mb-3 text-lg font-bold text-navy-700">Contact</h2>
                <dl className="grid gap-4 sm:grid-cols-3">
                    <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-gray-600">Helpline</dt>
                        <dd className="mt-0.5 text-[15px]">1800-000-0000 (placeholder)</dd>
                    </div>
                    <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-gray-600">Email</dt>
                        <dd className="mt-0.5 text-[15px]">support@example.com (placeholder)</dd>
                    </div>
                    <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-gray-600">Hours</dt>
                        <dd className="mt-0.5 text-[15px]">Mon to Sat, 9 am to 6 pm</dd>
                    </div>
                </dl>
            </section>
        </div>
    )
}