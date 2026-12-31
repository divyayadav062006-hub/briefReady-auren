'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const templates = [
    {
        category: 'Website Development',
        title: 'Marketing & Business Website',
        description:
            'Checks page count, responsive breakpoints, contact forms, pricing, copywriting, and hosting.',
        request:
            'I need a modern, responsive business website with around 5 pages. It should include a Home page, About Us, Services, Pricing, and Contact page. I also need a contact form, mobile-friendly layouts, and a professional design that matches my brand.',
        accent: 'mint',
    },
    {
        category: 'E-commerce',
        title: 'Online Storefront & Checkout',
        description:
            'Validates product catalogue size, payment gateways, shipping rules, inventory sync, and returns.',
        request:
            'I want to launch an online store for around 120 skincare products. Customers should be able to browse products, add items to a cart, and pay using UPI and cards. I also need shipping options, inventory management, order tracking, and a returns process.',
        accent: 'mint',
    },
    {
        category: 'Mobile Application',
        title: 'iOS & Android App',
        description:
            'Checks platform targets, offline mode, push notifications, authentication flows, and store submission.',
        request:
            'I need a fitness booking app for both iOS and Android. Users should be able to browse fitness classes, view available slots, book sessions, manage their bookings, and receive push reminders. The app should include user registration and login.',
        accent: 'mint',
    },
    {
        category: 'UI/UX Design',
        title: 'Product & Dashboard Redesign',
        description:
            'Verifies design handoff scope, design system tokens, user flows, and usability benchmarks.',
        request:
            'We want to redesign our B2B analytics dashboard. Please review the existing user flows, improve the navigation and overall usability, create a consistent design system, and provide responsive Figma designs for desktop and mobile.',
        accent: 'gold',
    },
    {
        category: 'General Project',
        title: 'Custom Scope & Discovery',
        description:
            'Ideal for mixed consulting, automation, or internal tool requests with open constraints.',
        request:
            'We want an internal workflow tool to automate client onboarding and project tracking. The tool should support multiple team members, task status updates, notifications, and a dashboard. We need help defining the complete scope, timeline, and budget.',
        accent: 'gold',
    },
] as const;

export default function TemplatesPage() {
    const router = useRouter();

    // Navigate to Workspace without keeping duplicate history entries.
    const handleWorkspaceNavigation = () => {
        const cameFromWorkspace =
            window.sessionStorage.getItem(
                'briefready-workspace-to-templates'
            ) === 'true';

        if (cameFromWorkspace) {
            window.sessionStorage.removeItem(
                'briefready-workspace-to-templates'
            );

            // Return to the existing Workspace page.
            router.back();
        } else {
            // If Templates was opened directly, navigate to Workspace.
            router.replace('/workspace');
        }
    };

    // Use selected template.
    const handleUseTemplate = (request: string) => {
        window.localStorage.setItem(
            'briefready-template-request',
            request
        );

        window.sessionStorage.removeItem(
            'briefready-workspace-to-templates'
        );

        // Keep Templates in browser history.
        router.push('/workspace');
    };

    return (
        <main className="min-h-screen overflow-x-hidden bg-[#F3F0E7] text-[#202B2A]">

            {/* NAVIGATION */}
            <header className="sticky top-0 z-40 px-4 pt-3">
                <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-[#D8D9D0] bg-white/90 px-5 py-3 shadow-[0_4px_24px_-6px_rgba(32,43,42,0.08)] backdrop-blur-xl sm:px-7">

                    <Link
                        href="/workspace"
                        className="flex shrink-0 items-center"
                    >
                        <Image
                            src="/briefready-visual-1.png"
                            alt="BriefReady Logo"
                            width={200}
                            height={70}
                            priority
                            className="h-10 w-auto object-contain sm:h-12"
                        />
                    </Link>

                    <div className="flex items-center gap-1 rounded-full bg-[#F3F0E7] p-1">

                        <button
                            type="button"
                            onClick={handleWorkspaceNavigation}
                            className="rounded-full px-4 py-2 text-xs font-medium text-[#64716D] transition hover:bg-white hover:text-[#075B53] sm:text-sm"
                        >
                            Workspace
                        </button>

                        <span className="rounded-full bg-[#075B53] px-4 py-2 text-xs font-semibold text-white shadow-sm sm:text-sm">
                            Templates
                        </span>

                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            window.alert(
                                'Choose a template and select “Use Template” to get started.'
                            )
                        }
                        className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[#64716D] transition hover:text-[#075B53] sm:text-sm"
                    >
                        <span className="material-symbols-outlined text-base text-[#C99D48]">
                            help
                        </span>

                        <span className="hidden sm:inline">
                            Help
                        </span>
                    </button>

                </nav>
            </header>

            {/* TEMPLATES SECTION */}
            <section className="mx-auto max-w-5xl px-5 pb-16 pt-8 sm:px-6 sm:pt-10">

                <div className="mb-6">

                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Templates
                    </h1>

                    <p className="mt-2 max-w-2xl text-sm leading-6 text-[#64716D] sm:text-base">
                        Select a project category to prefill a realistic client request and
                        test BriefReady&apos;s requirement analysis.
                    </p>

                </div>

                {/* TEMPLATE CARDS */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    {templates.map((template) => (

                        <article
                            key={template.title}
                            className={`flex min-h-[296px] flex-col rounded-[22px] border bg-white p-5 shadow-[0_5px_18px_-12px_rgba(32,43,42,0.22)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_28px_-16px_rgba(7,91,83,0.25)] ${template.accent === 'gold'
                                ? 'border-[#D2A94F]/40'
                                : 'border-[#D8D9D0]'
                                }`}
                        >

                            <span
                                className={`w-fit rounded-full px-3 py-1 text-[11px] font-semibold ${template.accent === 'gold'
                                    ? 'border border-[#D2A94F]/30 bg-[#F1E5C9] text-[#80601D]'
                                    : 'border border-[#A8C9B9]/40 bg-[#D8F1E9] text-[#075B53]'
                                    }`}
                            >
                                {template.category}
                            </span>

                            <h2 className="mt-3 text-lg font-bold leading-6 text-[#202B2A]">
                                {template.title}
                            </h2>

                            <p className="mt-2 text-[13px] leading-5 text-[#64716D]">
                                {template.description}
                            </p>

                            <blockquote className="mt-3 rounded-2xl bg-[#F3F0E7] px-3 py-3 text-xs italic leading-5 text-[#64716D]">
                                “{template.request}”
                            </blockquote>

                            <button
                                type="button"
                                onClick={() =>
                                    handleUseTemplate(template.request)
                                }
                                className="mt-auto w-full rounded-full bg-[#075B53] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#06443F] focus:outline-none focus:ring-2 focus:ring-[#075B53]/30 focus:ring-offset-2 active:scale-[0.98]"
                            >
                                Use Template
                            </button>

                        </article>

                    ))}

                </div>

            </section>

        </main>
    );
}