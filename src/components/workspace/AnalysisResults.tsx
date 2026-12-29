'use client';

import { useState } from 'react';
import Image from 'next/image';

interface RequirementItem {
    title: string;
    quote: string;
    reason?: string;
}

interface Props {
    originalText: string;
    onNewRequest: () => void;
}

const confirmed = [
    { title: 'Responsive Website', quote: 'Need a modern responsive website for our business.' },
    { title: 'Five Pages', quote: 'Around 5 pages.' },
    { title: 'Contact Form', quote: 'Should include contact forms' },
    { title: 'Pricing Section', quote: 'and a pricing section.' },
    { title: 'Project Budget', quote: 'Budget is approximately ₹50,000.' },
];

const unclear = [
    { title: 'Modern Design', quote: 'Need a modern responsive website', reason: '“Modern” is subjective. A visual reference or design direction is needed.' },
    { title: 'Delivery Timeline', quote: 'Need it done ASAP.', reason: '“ASAP” does not specify an exact deadline.' },
];

const missing = [
    'Target audience',
    'Branding assets and logo',
    'Website content and images',
    'Domain and hosting details',
];

const questions = [
    'Who is the target audience for this website?',
    'Do you have existing branding, logo and design references?',
    'What is the exact expected delivery date?',
    'Will you provide the website content and images?',
];

const deliverables = [
    'Responsive website design',
    'Approximately 5 website pages',
    'Contact form implementation',
    'Pricing section',
    'Mobile and tablet compatibility',
    'Website testing and quality check',
];

const riskKeywords = [
    {
        term: 'modern',
        reason: 'Subjective design term. Ask for visual references or design preferences.',
        severity: 'Medium',
    },
    {
        term: 'ASAP',
        reason: 'No specific deadline or delivery date has been provided.',
        severity: 'High',
    },
    {
        term: 'user-friendly',
        reason: 'The expected user experience and usability requirements are unclear.',
        severity: 'Medium',
    },
    {
        term: 'affordable',
        reason: 'The client has not defined a specific budget.',
        severity: 'High',
    },
    {
        term: 'fast',
        reason: 'Performance expectations need measurable targets.',
        severity: 'Medium',
    },
    {
        term: 'simple',
        reason: 'The expected level of functionality is not clearly defined.',
        severity: 'Medium',
    },
];

export default function AnalysisResults({ originalText, onNewRequest }: Props) {
    const [activeTab, setActiveTab] = useState('CONFIRMED');
    const [selectedQuote, setSelectedQuote] = useState<string | null>(null);
    const quoteStart = selectedQuote
        ? originalText.toLowerCase().indexOf(selectedQuote.toLowerCase())
        : -1;

    const highlightedText =
        quoteStart !== -1 && selectedQuote
            ? {
                before: originalText.slice(0, quoteStart),
                match: originalText.slice(
                    quoteStart,
                    quoteStart + selectedQuote.length
                ),
                after: originalText.slice(quoteStart + selectedQuote.length),
            }
            : null;
    const [copied, setCopied] = useState('');
    const [checkedItems, setCheckedItems] = useState<string[]>([]);

    const detectedFlags = riskKeywords.filter(({ term }) =>
        originalText.toLowerCase().includes(term.toLowerCase())
    );

    const copyText = async (text: string, label: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(label);
            setTimeout(() => setCopied(''), 1800);
        } catch {
            alert('Unable to copy. Please try again.');
        }
    };

    const highlightQuote = (quote: string) => {
        setSelectedQuote(quote);
        setTimeout(() => {
            document.getElementById('original-request')?.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            });
        }, 50);
    };

    const requirements: RequirementItem[] =
        activeTab === 'CONFIRMED'
            ? confirmed
            : activeTab === 'UNCLEAR'
                ? unclear
                : missing.map((item) => ({
                    title: item,
                    quote: '',
                    reason: 'This information was not found in the original request.',
                }));
    const brief = `PROJECT OVERVIEW
A responsive five-page business website.

CONFIRMED REQUIREMENTS
• Responsive website
• Approximately five pages
• Contact forms
• Pricing section
• Approximate budget: ₹50,000

NEEDS CLARIFICATION
• Meaning and direction of modern design
• Exact project deadline

MISSING INFORMATION
• Target audience
• Branding assets
• Website content and images
• Domain and hosting details`;

    const [editedBrief, setEditedBrief] = useState(brief);

    const questionsText = questions.map((q, i) => `${i + 1}. ${q}`).join('\n');

    return (
        <main className="min-h-screen bg-[#F3F0E7] px-4 py-8 sm:px-8">

            <div className="mx-auto max-w-7xl">

                <header className="mb-8 flex flex-wrap items-center justify-between gap-4">

                    <div className="flex items-center gap-4">

                        <Image
                            src="/briefready-visual-1.png"
                            alt="BriefReady Logo"
                            width={200}
                            height={70}
                            priority
                            className="h-12 w-auto object-contain"
                        />

                        <div className="border-l border-[#D8D9D0] pl-4">
                            <p className="text-xs font-bold uppercase tracking-widest text-[#075B53]">
                                BriefReady Workspace
                            </p>

                            <h1 className="mt-1 text-2xl font-bold text-[#202B2A] sm:text-3xl">
                                Your Project Analysis
                            </h1>

                            <p className="mt-1 text-sm text-[#64716D]">
                                Review your extracted requirements and project brief.
                            </p>
                        </div>

                    </div>

                    <button
                        onClick={onNewRequest}
                        className="rounded-full border border-[#075B53] px-5 py-2.5 text-sm font-semibold text-[#075B53] hover:bg-[#D8F1E9]"
                    >
                        + New Request
                    </button>

                </header>

                <div className="grid gap-6 lg:grid-cols-3">

                    {/* Original Request */}
                    <section id="original-request" className="rounded-3xl border border-[#E4E2D9] bg-white p-6 lg:col-span-1">
                        <h2 className="text-lg font-bold text-[#202B2A]">Original Client Request</h2>
                        <p className="mb-5 mt-1 text-xs text-[#929992]">Your original message, preserved for reference.</p>
                        <div
                            id="original-request"
                            className="whitespace-pre-wrap rounded-2xl bg-[#F8F7F2] p-4 text-sm leading-7 text-[#46514E]"
                        >
                            {highlightedText ? (
                                <>
                                    {highlightedText.before}
                                    <mark className="rounded bg-[#F9E5A9] px-1 font-semibold text-[#72520C]">
                                        {highlightedText.match}
                                    </mark>
                                    {highlightedText.after}
                                </>
                            ) : (
                                originalText
                            )}
                        </div>
                        <p className="mt-4 text-xs text-[#929992]">Select a requirement's quote to locate it in the original request.</p>
                    </section>

                    {/* Analysis */}
                    <section className="rounded-3xl border border-[#E4E2D9] bg-white p-6 lg:col-span-2">

                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-[#929992]">AI Clarity Score</p>
                                <div className="mt-2 flex items-baseline gap-2">
                                    <span className="text-5xl font-bold text-[#075B53]">72</span>
                                    <span className="text-lg text-[#929992]">/100</span>
                                </div>
                            </div>
                            <div className="h-20 w-20 rounded-full border-[8px] border-[#D8F1E9] border-t-[#075B53] flex items-center justify-center">
                                <span className="text-sm font-bold text-[#075B53]">72%</span>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-3 gap-3">
                            {[
                                { label: 'Confirmed', count: 5, color: 'text-[#075B53]', bg: 'bg-[#D8F1E9]' },
                                { label: 'Unclear', count: 2, color: 'text-[#9A6A13]', bg: 'bg-[#FBF0D7]' },
                                { label: 'Missing', count: 4, color: 'text-[#B45D4B]', bg: 'bg-[#FBE8E3]' },
                            ].map((item) => (
                                <div key={item.label} className={`${item.bg} rounded-2xl p-4 text-center`}>
                                    <p className={`text-2xl font-bold ${item.color}`}>{item.count}</p>
                                    <p className={`mt-1 text-xs font-semibold ${item.color}`}>{item.label}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 flex flex-wrap gap-2 border-b border-[#E8E9E3] pb-3">
                            {['CONFIRMED', 'UNCLEAR', 'MISSING'].map((tab) => (
                                <button key={tab} onClick={() => setActiveTab(tab)}
                                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${activeTab === tab ? 'bg-[#075B53] text-white' : 'bg-[#F3F0E7] text-[#64716D] hover:bg-[#D8F1E9]'}`}>
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="mt-5 space-y-3">
                            {requirements.map((item, index) => (
                                <div key={index} className="rounded-2xl border border-[#E8E9E3] p-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <p className="text-sm font-semibold text-[#202B2A]">{item.title}</p>
                                        <span className="text-xs text-[#929992]">#{index + 1}</span>
                                    </div>
                                    {'quote' in item && item.quote && (
                                        <button onClick={() => highlightQuote(item.quote)}
                                            className="mt-2 text-left text-xs italic text-[#075B53] hover:underline">
                                            “{item.quote}” ↗
                                        </button>
                                    )}
                                    {item.reason && (
                                        <p className="mt-2 text-xs leading-5 text-[#64716D]">
                                            {item.reason}
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>

                    </section>
                </div>

                {/* Structured Brief */}
                <section className="mt-6 rounded-3xl border border-[#E4E2D9] bg-white p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#075B53]">Ready for Review</p>
                            <h2 className="mt-2 text-2xl font-bold text-[#202B2A]">Structured Project Brief</h2>
                        </div>
                        <button onClick={() => copyText(editedBrief, 'brief')}
                            className="rounded-full bg-[#075B53] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#06443F]">
                            {copied === 'brief' ? 'Copied!' : 'Copy Brief'}
                        </button>
                    </div>
                    <textarea
                        value={editedBrief}
                        onChange={(e) => setEditedBrief(e.target.value)}
                        rows={12}
                        className="mt-6 w-full resize-y rounded-2xl border border-[#E8E9E3] bg-[#F8F7F2] p-5 text-sm leading-7 text-[#46514E] outline-none transition focus:border-[#075B53] focus:ring-2 focus:ring-[#D8F1E9]"
                    />                </section>

                {/* Deliverables Checklist */}
                <section className="mt-6 rounded-3xl border border-[#E4E2D9] bg-white p-6 sm:p-8">

                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#075B53]">
                                Project Progress
                            </p>
                            <h2 className="mt-2 text-2xl font-bold text-[#202B2A]">
                                Deliverables Checklist
                            </h2>
                        </div>

                        <span className="rounded-full bg-[#D8F1E9] px-4 py-2 text-sm font-bold text-[#075B53]">
                            {checkedItems.length}/{deliverables.length} Done
                        </span>
                    </div>

                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#E8E9E3]">
                        <div
                            className="h-full rounded-full bg-[#075B53] transition-all duration-300"
                            style={{
                                width: `${(checkedItems.length / deliverables.length) * 100}%`,
                            }}
                        />
                    </div>

                    <div className="mt-6 space-y-3">
                        {deliverables.map((item, index) => {
                            const checked = checkedItems.includes(item);

                            return (
                                <label
                                    key={index}
                                    className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${checked
                                        ? 'border-[#B8DDD0] bg-[#F0F8F4]'
                                        : 'border-[#E8E9E3] bg-[#F8F7F2] hover:border-[#75CFC1]'
                                        }`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={() => {
                                            setCheckedItems((previous) =>
                                                checked
                                                    ? previous.filter((value) => value !== item)
                                                    : [...previous, item]
                                            );
                                        }}
                                        className="h-5 w-5 accent-[#075B53]"
                                    />

                                    <span
                                        className={`text-sm ${checked
                                            ? 'text-[#929992] line-through'
                                            : 'text-[#46514E]'
                                            }`}
                                    >
                                        {item}
                                    </span>
                                </label>
                            );
                        })}
                    </div>

                </section>

                {/* Vague Terms & Risk Flags */}
                <section className="mt-6 rounded-3xl border border-[#E4E2D9] bg-white p-6 sm:p-8">

                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-[#B1842D]">
                            Attention Required
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-[#202B2A]">
                            Vague Terms & Risk Flags
                        </h2>

                        <p className="mt-2 text-sm text-[#64716D]">
                            Words in the client's request that may need further clarification.
                        </p>
                    </div>

                    {detectedFlags.length === 0 ? (
                        <div className="mt-6 rounded-2xl bg-[#F0F8F4] p-5">
                            <p className="text-sm font-semibold text-[#075B53]">
                                No predefined vague terms detected.
                            </p>
                        </div>
                    ) : (
                        <div className="mt-6 space-y-3">

                            {detectedFlags.map((flag) => (
                                <div
                                    key={flag.term}
                                    className="flex flex-col gap-3 rounded-2xl border border-[#E8E9E3] bg-[#F8F7F2] p-4 sm:flex-row sm:items-center sm:justify-between"
                                >

                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">

                                            <span className="font-bold text-[#202B2A]">
                                                "{flag.term}"
                                            </span>

                                            <span
                                                className={`rounded-full px-3 py-1 text-[10px] font-bold ${flag.severity === 'High'
                                                    ? 'bg-[#FBE8E3] text-[#B45D4B]'
                                                    : 'bg-[#FBF0D7] text-[#9A6A13]'
                                                    }`}
                                            >
                                                {flag.severity} Risk
                                            </span>

                                        </div>

                                        <p className="mt-2 text-sm leading-6 text-[#64716D]">
                                            {flag.reason}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() =>
                                            copyText(
                                                `Please clarify what you mean by "${flag.term}". ${flag.reason}`,
                                                `flag-${flag.term}`
                                            )
                                        }
                                        className="shrink-0 rounded-full border border-[#075B53] px-4 py-2 text-xs font-semibold text-[#075B53] hover:bg-[#D8F1E9]"
                                    >
                                        {copied === `flag-${flag.term}` ? 'Copied!' : 'Copy Question'}
                                    </button>

                                </div>
                            ))}

                        </div>
                    )}

                </section>

                {/* Questions */}
                <section className="mt-6 rounded-3xl border border-[#E4E2D9] bg-white p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#B1842D]">Next Steps</p>
                            <h2 className="mt-2 text-2xl font-bold text-[#202B2A]">Questions for Your Client</h2>
                        </div>
                        <button onClick={() => copyText(questionsText, 'questions')}
                            className="rounded-full border border-[#075B53] px-5 py-2.5 text-sm font-semibold text-[#075B53] hover:bg-[#D8F1E9]">
                            {copied === 'questions' ? 'Copied!' : 'Copy Questions'}
                        </button>
                    </div>

                    <div className="mt-5 space-y-3">
                        {questions.map((question, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between gap-4 rounded-2xl bg-[#F8F7F2] p-4"
                            >
                                <div className="flex items-start gap-3">
                                    <span className="font-bold text-[#075B53]">{index + 1}.</span>
                                    <p className="text-sm text-[#46514E]">{question}</p>
                                </div>

                                <button
                                    onClick={() => copyText(question, `question-${index}`)}
                                    className="flex shrink-0 items-center gap-1 rounded-full border border-[#D8D9D0] px-3 py-2 text-xs font-semibold text-[#075B53] transition hover:bg-[#D8F1E9]"
                                >
                                    <span className="material-symbols-outlined text-sm">
                                        {copied === `question-${index}` ? 'check' : 'content_copy'}
                                    </span>
                                    {copied === `question-${index}` ? 'Copied' : 'Copy'}
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                <p className="py-8 text-center text-xs text-[#929992]">
                    This is a demonstration analysis using sample data. AI analysis will be connected later.
                </p>

            </div>
        </main>
    );
}