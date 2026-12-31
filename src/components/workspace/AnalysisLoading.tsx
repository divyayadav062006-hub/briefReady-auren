'use client';

import { useEffect, useState } from 'react';

interface AnalysisLoadingProps {
    onComplete: () => void;
}

const stages = [
    'Scanning Original Request',
    'Identifying Project Requirements',
    'Analysing Ambiguous Information',
    'Verifying Original Client Statements',
    'Preparing Structured Brief',
];

export default function AnalysisLoading({
    onComplete,
}: AnalysisLoadingProps) {
    const [currentStage, setCurrentStage] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const duration = 800;
        const interval = 20;
        const totalSteps = duration / interval;

        let elapsed = 0;

        const timer = setInterval(() => {
            elapsed++;

            const stageProgress = Math.min(
                elapsed / totalSteps,
                1
            );

            setProgress(
                Math.round(
                    ((currentStage + stageProgress) / stages.length) * 100
                )
            );

            if (elapsed >= totalSteps) {
                clearInterval(timer);

                if (currentStage < stages.length - 1) {
                    setCurrentStage((previous) => previous + 1);
                } else {
                    onComplete();
                }
            }
        }, interval);

        return () => clearInterval(timer);
    }, [currentStage, onComplete]);

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#F3F0E7] px-5 py-12">

            <div className="w-full max-w-xl rounded-3xl border border-[#D8D9D0] bg-white p-7 shadow-xl sm:p-10">

                <div className="mb-7 text-center">

                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D8F1E9] text-[#075B53]">

                        <span
                            className="material-symbols-outlined animate-spin text-3xl"

                        >
                            refresh
                        </span>

                    </div>

                    <h1 className="text-2xl font-bold text-[#202B2A]">
                        Analysing Client Request
                    </h1>

                    <p className="mt-2 text-sm text-[#64716D]">
                        Processing your project requirements...
                    </p>

                </div>

                {/* Progress */}

                <div className="mb-3 flex items-center justify-between">

                    <span className="text-xs font-semibold text-[#64716D]">
                        Analysis Progress
                    </span>

                    <span className="text-lg font-bold text-[#075B53]">
                        {progress}%
                    </span>

                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-[#E8E9E3]">

                    <div
                        className="h-full rounded-full bg-gradient-to-r from-[#075B53] to-[#75CFC1] transition-all duration-200"
                        style={{ width: `${progress}%` }}
                    />

                </div>

                {/* Five Stages */}

                <div className="mt-9 space-y-5">

                    {stages.map((stage, index) => {

                        const completed = index < currentStage;
                        const active = index === currentStage;

                        return (
                            <div
                                key={stage}
                                className="flex items-center gap-4"
                            >

                                <div
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${completed
                                        ? 'bg-[#075B53] text-white'
                                        : active
                                            ? 'bg-[#D8F1E9] text-[#075B53]'
                                            : 'bg-[#F3F0E7] text-[#929992]'
                                        }`}
                                >

                                    <span className="material-symbols-outlined text-lg">
                                        {completed
                                            ? 'check'
                                            : active
                                                ? 'autorenew'
                                                : 'radio_button_unchecked'}
                                    </span>

                                </div>

                                <div className="flex-1">

                                    <p
                                        className={`text-sm font-semibold ${active || completed
                                            ? 'text-[#075B53]'
                                            : 'text-[#929992]'
                                            }`}
                                    >
                                        {stage}
                                    </p>

                                </div>

                                <span className="text-xs font-semibold text-[#929992]">
                                    0{index + 1}
                                </span>

                            </div>
                        );
                    })}

                </div>

                <p className="mt-9 text-center text-xs text-[#929992]">
                    Please wait while we prepare your project brief.
                </p>

            </div>
        </main>
    );
}