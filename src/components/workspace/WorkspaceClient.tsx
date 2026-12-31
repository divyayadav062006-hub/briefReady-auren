'use client';

import { useEffect, useState } from 'react';
import AnalysisResults from './AnalysisResults';
import AnalysisLoading from './AnalysisLoading';
import Image from 'next/image';
import {
    sampleProjects,
    type AnalyzeResponse,
} from '@/lib/workspaceData';

export default function WorkspaceClient() {
    const [request, setRequest] = useState('');
    const [showResults, setShowResults] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showAnalysis, setShowAnalysis] = useState(false);
    const [analysisData, setAnalysisData] = useState<AnalyzeResponse | null>(null);
    const MAX_CHARACTERS = 5000;

    // Prefill the workspace when a user selects a template.
    useEffect(() => {
        const templateRequest = window.localStorage.getItem(
            'briefready-template-request'
        );

        if (templateRequest) {
            setRequest(templateRequest);
            window.localStorage.removeItem('briefready-template-request');
        }
    }, []);

    const handleClear = () => {
        setRequest('');
        setError('');
    };

    const handleSampleClick = (sampleRequest: string) => {
        setRequest(sampleRequest);
        setError('');

        document
            .getElementById('request-input')
            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const handleAnalyse = async () => {
        if (!request.trim()) {
            setError('Please enter your client request before analysing.');
            return;
        }

        if (request.trim().length < 20) {
            setError('Please provide a little more detail about the project.');
            return;
        }

        setError('');
        setIsLoading(true);
        setShowAnalysis(true);
        setShowResults(false);
        setAnalysisData(null);

        try {
            const response = await fetch(
                'https://briefready-nwei.onrender.com/api/analyze',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        requestText: request.trim(),
                    }),
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(
                    `Analysis failed (${response.status}): ${errorText}`
                );
            }

            const data: AnalyzeResponse = await response.json();

            setAnalysisData(data);
            setShowAnalysis(false);
            setShowResults(true);

        } catch (err) {
            console.error('Backend analysis error:', err);

            setShowAnalysis(false);

            setError(
                err instanceof Error
                    ? err.message
                    : 'Something went wrong. Please try again.'
            );

        } finally {
            setIsLoading(false);
        }
    };

    const accentStyles = {
        mint: {
            border: 'border-[#075B53]/30',
            icon: 'bg-[#D8F1E9] text-[#075B53]',
            arrow: 'text-[#075B53]',
        },
        gold: {
            border: 'border-[#D2A94F]/40',
            icon: 'bg-[#F1E5C9] text-[#80601D]',
            arrow: 'text-[#C99D48]',
        },
        aqua: {
            border: 'border-[#75CFC1]/50',
            icon: 'bg-[#D8F1E9] text-[#075B53]',
            arrow: 'text-[#075B53]',
        },
    };
    if (showAnalysis) {
        return (
            <AnalysisLoading
                onComplete={() => { }}
            />
        );
    }

    if (showResults) {
        return (
            <AnalysisResults
                originalText={request}
                analysisData={analysisData!}
                onNewRequest={() => {
                    setRequest('');
                    setShowResults(false);
                    setError('');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
            />
        );
    }

    return (
        <main className="min-h-screen overflow-x-hidden bg-[#F3F0E7] text-[#202B2A]">

            {/* NAVIGATION */}
            <header className="sticky top-0 z-40 px-4 pt-3">
                <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-[#D8D9D0] bg-white/90 px-5 py-3 shadow-[0_4px_24px_-6px_rgba(32,43,42,0.08)] backdrop-blur-xl sm:px-7">

                    <a href="/workspace" className="flex items-center shrink-0">
                        <Image
                            src="/briefready-visual-1.png"
                            alt="BriefReady Logo"
                            width={200}
                            height={70}
                            priority
                            className="h-12 w-auto object-contain"
                        />
                    </a>

                    <div className="flex items-center gap-1 rounded-full bg-[#F3F0E7] p-1">
                        <a
                            href="/workspace"
                            className="rounded-full bg-[#075B53] px-4 py-2 text-xs font-semibold text-white shadow-sm sm:text-sm"
                        >
                            Workspace
                        </a>

                        <a
                            href="/templates"
                            onClick={() => {
                                window.sessionStorage.setItem(
                                    'briefready-workspace-to-templates',
                                    'true'
                                );
                            }}
                            className="rounded-full px-4 py-2 text-xs font-medium text-[#64716D] transition hover:bg-white hover:text-[#075B53] sm:text-sm"
                        >
                            Templates
                        </a>
                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            alert('Paste your client request and analyse it to get started.')
                        }
                        className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[#64716D] transition hover:text-[#075B53] sm:text-sm"
                    >
                        <span className="material-symbols-outlined text-base text-[#C99D48]">
                            help
                        </span>
                        Help
                    </button>
                </nav>
            </header>

            {/* HERO SECTION */}
            <section className="relative mx-auto flex max-w-5xl flex-col items-center px-5 pb-8 pt-14 text-center sm:pt-16">

                <div className="hero-mint-glow pointer-events-none absolute inset-0 -z-0" />

                <span className="relative z-10 rounded-full border border-[#D2A94F]/40 bg-[#F1E5C9] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#60491B]">
                    ✦ Your Project Clarity Workspace
                </span>

                <h1 className="relative z-10 mt-5 max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-[58px]">
                    Turn Unclear Ideas
                    <br />
                    Into{' '}
                    <span className="text-[#075B53]">
                        Actionable Briefs.
                    </span>
                </h1>

                <p className="relative z-10 mt-5 max-w-2xl text-sm leading-7 text-[#64716D] sm:text-base">
                    Transform your client&apos;s rough ideas into clear, verified
                    requirements, structured project briefs, and the right questions
                    to ask.
                </p>

                {/* Workflow Indicator */}
                <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3 rounded-full border border-[#D8D9D0] bg-white px-5 py-3 text-xs font-semibold shadow-sm">

                    <span className="flex items-center gap-2 text-[#64716D]">
                        <span className="rounded-full bg-[#F1E5C9] p-1 text-[#80601D]">
                            <span className="material-symbols-outlined text-sm">
                                article
                            </span>
                        </span>
                        Rough Request
                    </span>

                    <span className="text-[#A8C9B9]">→</span>

                    <span className="flex items-center gap-2 text-[#075B53]">
                        <span className="rounded-full bg-[#D8F1E9] p-1">
                            <span className="material-symbols-outlined text-sm">
                                auto_awesome
                            </span>
                        </span>
                        Clarity Analysis
                    </span>

                    <span className="text-[#A8C9B9]">→</span>

                    <span className="flex items-center gap-2 text-[#075B53]">
                        <span className="rounded-full bg-[#D8F1E9] p-1">
                            <span className="material-symbols-outlined text-sm">
                                description
                            </span>
                        </span>
                        Structured Brief
                    </span>
                </div>
            </section>

            {/* REQUEST INPUT CARD */}
            <section className="mx-auto max-w-5xl px-4 sm:px-6">

                <div className="overflow-hidden rounded-2xl border border-[#A8C9B9]/60 bg-white shadow-[0_12px_35px_-15px_rgba(7,91,83,0.14)]">

                    <div className="flex flex-col gap-3 border-b border-[#C5E7DA] bg-[#E4F3EC] p-5 sm:flex-row sm:items-center sm:px-7 sm:py-6">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#075B53]/10 bg-white text-[#075B53]">
                            <span className="material-symbols-outlined">
                                description
                            </span>
                        </div>

                        <div>
                            <h2 className="text-xl font-bold">
                                Start with a client request
                            </h2>

                            <p className="mt-1 text-sm text-[#64716D]">
                                Paste the client&apos;s message below. We&apos;ll help you
                                identify what&apos;s clear, what&apos;s missing, and what
                                needs clarification.
                            </p>
                        </div>
                    </div>

                    <div className="p-5 sm:p-7">

                        <textarea
                            id="request-input"
                            value={request}
                            onChange={(event) => {
                                setRequest(event.target.value.slice(0, MAX_CHARACTERS));
                                setError('');
                            }}
                            rows={7}
                            maxLength={MAX_CHARACTERS}
                            placeholder={`Paste your client's project request here...

Example: I need a modern e-commerce website for my clothing brand. It should have product listings, payment integration, customer accounts, and a launch within two months...`}
                            className="w-full resize-y rounded-xl border border-[#D8D9D0] bg-[#F5F4EF] p-4 text-sm leading-6 text-[#202B2A] outline-none transition placeholder:text-[#929992] focus:border-[#075B53] focus:ring-2 focus:ring-[#075B53]/15 sm:p-5"
                        />

                        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                            <div className="flex flex-wrap items-center gap-4">

                                <span className="rounded-full border border-[#075B53]/15 bg-[#D8F1E9] px-3 py-1 font-mono text-xs text-[#075B53]">
                                    {request.length} / {MAX_CHARACTERS} characters
                                </span>

                                <button
                                    type="button"
                                    onClick={handleClear}
                                    className="flex items-center gap-1 text-xs font-semibold text-[#64716D] transition hover:text-[#075B53]"
                                >
                                    <span className="material-symbols-outlined text-sm">
                                        close
                                    </span>
                                    Clear text
                                </button>

                            </div>

                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

                                <span className="text-xs text-[#64716D]">
                                    No account required. Your work isn&apos;t saved.
                                </span>

                                <button
                                    type="button"
                                    onClick={handleAnalyse}
                                    disabled={isLoading}
                                    className="flex items-center justify-center gap-2 rounded-full border border-[#D2A94F]/50 bg-gradient-to-r from-[#075B53] to-[#06443F] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg active:scale-95 disabled:cursor-wait disabled:opacity-70"
                                >
                                    {isLoading ? 'Preparing...' : 'Analyse My Request'}

                                    <span className="text-[#D2A94F]">→</span>
                                </button>

                            </div>
                        </div>

                        {error && (
                            <p role="alert" className="mt-3 text-sm font-medium text-red-600">
                                {error}
                            </p>
                        )}

                    </div>
                </div>
            </section>

            {/* SAMPLE PROJECTS */}
            <section className="mx-auto mt-9 max-w-5xl px-4 sm:px-6">

                <div className="mb-4 flex items-center justify-between gap-3">
                    <h2 className="text-base font-bold">
                        Not sure where to start?
                    </h2>

                    <span className="text-xs text-[#64716D]">
                        Click a sample to prefill
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                    {sampleProjects.map((project) => {
                        const accent = accentStyles[project.accent];

                        return (
                            <button
                                key={project.title}
                                type="button"
                                onClick={() => handleSampleClick(project.request)}
                                className={`group flex flex-col gap-3 rounded-xl border border-t-4 ${accent.border} bg-white p-5 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg`}
                            >

                                <div className="flex items-center justify-between">

                                    <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${accent.icon}`}>
                                        <span className="material-symbols-outlined">
                                            {project.icon}
                                        </span>
                                    </span>

                                    <span className={`material-symbols-outlined transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${accent.arrow}`}>
                                        north_east
                                    </span>

                                </div>

                                <h3 className="font-semibold text-[#202B2A]">
                                    {project.title}
                                </h3>

                                <p className="text-sm leading-6 text-[#64716D]">
                                    {project.description}
                                </p>

                            </button>
                        );
                    })}

                </div>
            </section>

            {/* THREE STEP WORKFLOW */}
            <section className="mx-auto mt-10 max-w-5xl px-4 pb-8 sm:px-6">

                <div className="rounded-2xl border border-[#D2A94F]/30 bg-gradient-to-br from-[#F1E5C9]/50 to-[#D8F1E9]/50 p-5 sm:p-8">

                    <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <h2 className="text-xl font-bold">
                            From Rough Ideas to Clear Requirements
                        </h2>

                        <span className="text-xs font-semibold uppercase tracking-wider text-[#075B53]">
                            3-Step Workflow
                        </span>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">

                        {[
                            {
                                number: '01',
                                title: 'Paste the Request',
                                description:
                                    'Start with any rough client message or project idea.',
                                color: 'mint',
                            },
                            {
                                number: '02',
                                title: 'Analyse the Details',
                                description:
                                    'Identify confirmed requirements, unclear information and missing details.',
                                color: 'gold',
                            },
                            {
                                number: '03',
                                title: 'Get Your Clear Brief',
                                description:
                                    'Generate a structured brief and useful questions to send back to your client.',
                                color: 'aqua',
                            },
                        ].map((step) => (
                            <div
                                key={step.number}
                                className="rounded-xl border border-white/80 bg-white/90 p-5 shadow-sm"
                            >
                                <span
                                    className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${step.color === 'gold'
                                        ? 'bg-[#F1E5C9] text-[#80601D]'
                                        : 'bg-[#D8F1E9] text-[#075B53]'
                                        }`}
                                >
                                    {step.number}
                                </span>

                                <h3 className="mt-3 font-semibold">
                                    {step.title}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[#64716D]">
                                    {step.description}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* SAMPLE ANALYSIS PREVIEW */}
            <section className="mx-auto max-w-5xl px-4 pb-16 pt-5 sm:px-6">

                <div className="rounded-2xl border border-[#D8D9D0] bg-white p-5 shadow-[0_8px_30px_-15px_rgba(32,43,42,0.12)] sm:p-8">

                    {/* Preview Header */}
                    <div className="mb-6">

                        <span className="inline-flex items-center gap-1 rounded-full border border-[#075B53]/15 bg-[#D8F1E9] px-3 py-1 text-[11px] font-semibold text-[#075B53]">
                            <span className="material-symbols-outlined text-xs">
                                visibility
                            </span>
                            Sample Preview
                        </span>

                        <h2 className="mt-3 text-xl font-bold sm:text-2xl">
                            See What BriefReady Can Uncover
                        </h2>

                        <p className="mt-2 text-sm text-[#64716D]">
                            Turn an unclear client message into a structured project understanding.
                        </p>

                    </div>

                    {/* Preview Columns */}
                    <div className="grid gap-4 md:grid-cols-3">

                        {/* Original Client Request */}
                        <div className="flex flex-col rounded-2xl border border-[#D8D9D0] bg-[#F5F4EF] p-4">

                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-sm font-semibold">
                                    Original Client Request
                                </h3>

                                <span className="material-symbols-outlined text-sm text-[#64716D]">
                                    format_quote
                                </span>
                            </div>

                            <p className="flex-1 text-sm leading-7 text-[#46514E]">
                                &quot;Need a{' '}
                                <span className="rounded bg-[#D8F1E9] px-1 text-[#075B53]">
                                    modern
                                </span>{' '}
                                <span className="rounded bg-[#D8F1E9] px-1 text-[#075B53]">
                                    responsive website
                                </span>{' '}
                                with{' '}
                                <span className="rounded bg-[#D8F1E9] px-1 text-[#075B53]">
                                    5 pages
                                </span>
                                ,{' '}
                                <span className="rounded bg-[#D8F1E9] px-1 text-[#075B53]">
                                    contact form
                                </span>
                                , and{' '}
                                <span className="rounded bg-[#D8F1E9] px-1 text-[#075B53]">
                                    pricing
                                </span>
                                . Need it{' '}
                                <span className="rounded bg-[#F1E5C9] px-1 text-[#80601D]">
                                    ASAP
                                </span>
                                .&quot;
                            </p>

                            <div className="mt-5 flex flex-wrap gap-2 text-[10px] font-semibold">

                                <span className="rounded-full bg-[#D8F1E9] px-2.5 py-1 text-[#075B53]">
                                    Confirmed
                                </span>

                                <span className="rounded-full bg-[#F1E5C9] px-2.5 py-1 text-[#80601D]">
                                    Unclear
                                </span>

                                <span className="rounded-full bg-[#F5D9D5] px-2.5 py-1 text-[#A04437]">
                                    Missing
                                </span>

                            </div>
                        </div>

                        {/* Brief & Clarity Score */}
                        <div className="rounded-2xl border border-[#D8D9D0] bg-white p-4">

                            <div className="mb-3 flex items-center justify-between gap-2">
                                <h3 className="text-sm font-semibold">
                                    Brief &amp; Clarity Score
                                </h3>

                                <span className="text-lg font-bold text-[#075B53]">
                                    72%
                                </span>
                            </div>

                            {/* Score Bar */}
                            <div className="h-2 overflow-hidden rounded-full bg-[#E8E9E3]">
                                <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#075B53] to-[#75CFC1]" />
                            </div>

                            {/* Status Counts */}
                            <div className="mt-3 grid grid-cols-3 gap-2">

                                <div className="rounded-lg bg-[#D8F1E9] p-2 text-center">
                                    <p className="text-lg font-bold text-[#075B53]">5</p>
                                    <p className="text-[10px] font-semibold text-[#075B53]">
                                        Confirmed
                                    </p>
                                </div>

                                <div className="rounded-lg bg-[#F1E5C9] p-2 text-center">
                                    <p className="text-lg font-bold text-[#80601D]">3</p>
                                    <p className="text-[10px] font-semibold text-[#80601D]">
                                        Unclear
                                    </p>
                                </div>

                                <div className="rounded-lg bg-[#F5D9D5] p-2 text-center">
                                    <p className="text-lg font-bold text-[#A04437]">2</p>
                                    <p className="text-[10px] font-semibold text-[#A04437]">
                                        Missing
                                    </p>
                                </div>

                            </div>

                            {/* Example Requirements */}
                            <div className="mt-3 space-y-2">

                                <div className="flex items-center justify-between gap-2 rounded-lg bg-[#F5F4EF] p-2.5">
                                    <span className="text-xs text-[#46514E]">
                                        Responsive 5-page layout
                                    </span>

                                    <span className="shrink-0 rounded-full bg-[#D8F1E9] px-2 py-1 text-[9px] font-semibold text-[#075B53]">
                                        Confirmed
                                    </span>
                                </div>

                                <div className="flex items-center justify-between gap-2 rounded-lg bg-[#F5F4EF] p-2.5">
                                    <span className="text-xs text-[#46514E]">
                                        Hosting &amp; brand assets
                                    </span>

                                    <span className="shrink-0 rounded-full bg-[#F5D9D5] px-2 py-1 text-[9px] font-semibold text-[#A04437]">
                                        Missing
                                    </span>
                                </div>

                            </div>
                        </div>

                        {/* Questions & Suggestions */}
                        <div className="rounded-2xl border border-[#D2A94F]/25 bg-[#F9F6ED] p-4">

                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-sm font-semibold">
                                    Questions &amp; Suggestions
                                </h3>

                                <span className="material-symbols-outlined text-sm text-[#C99D48]">
                                    forum
                                </span>
                            </div>

                            <div className="space-y-2.5">

                                <div className="rounded-xl border border-[#E7E2D5] bg-white p-3 text-xs leading-5 text-[#46514E]">
                                    &quot;What specific design style or reference sites feel modern to you?&quot;
                                </div>

                                <div className="rounded-xl border border-[#E7E2D5] bg-white p-3 text-xs leading-5 text-[#46514E]">
                                    &quot;What exact target launch date are you aiming for instead of ASAP?&quot;
                                </div>

                                <div className="rounded-xl border border-[#E7E2D5] bg-white p-3 text-xs leading-5 text-[#46514E]">
                                    &quot;Will you provide final copy, logo files, and hosting access?&quot;
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

        </main>
    );
}