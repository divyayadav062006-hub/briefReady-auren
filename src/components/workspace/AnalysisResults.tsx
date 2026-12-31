'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { AnalyzeResponse } from '@/lib/workspaceData';
import { jsPDF } from 'jspdf';

interface RequirementItem {
    title: string;
    quote: string;
    reason?: string;
    startIndex: number | null;
    endIndex: number | null;
    quoteVerified: boolean;
}

interface Props {
    originalText: string;
    analysisData: AnalyzeResponse;
    onNewRequest: () => void;
}

export default function AnalysisResults({
    originalText,
    analysisData,
    onNewRequest,
}: Props) {
    const [activeTab, setActiveTab] = useState<
        'CONFIRMED' | 'UNCLEAR' | 'MISSING'
    >('CONFIRMED');

    const [selectedQuote, setSelectedQuote] = useState<string | null>(null);
    const [copied, setCopied] = useState('');
    const [checkedItems, setCheckedItems] = useState<string[]>([]);

    const confirmed: RequirementItem[] = analysisData.confirmed.map((item) => ({
        title: item.requirement,
        quote: item.quote ?? '',
        reason: item.reason,
        startIndex: item.startIndex,
        endIndex: item.endIndex,
        quoteVerified: item.quoteVerified,
    }));

    const unclear: RequirementItem[] = analysisData.unclear.map((item) => ({
        title: item.requirement,
        quote: item.quote ?? '',
        reason: item.reason,
        startIndex: item.startIndex,
        endIndex: item.endIndex,
        quoteVerified: item.quoteVerified,
    }));

    const missing: RequirementItem[] = analysisData.missing.map((item) => ({
        title: item.requirement,
        quote: item.quote ?? '',
        reason: item.reason,
        startIndex: item.startIndex,
        endIndex: item.endIndex,
        quoteVerified: item.quoteVerified,
    }));

    // Backend-generated client questions and deliverables
    const questions = analysisData.clientQuestions ?? [];
    const deliverables = analysisData.deliverablesChecklist ?? [];

    // Backend-generated risk flags
    const detectedFlags = analysisData.ruleFlags ?? [];

    // Select the correct requirements tab
    const requirements: RequirementItem[] =
        activeTab === 'CONFIRMED'
            ? confirmed
            : activeTab === 'UNCLEAR'
                ? unclear
                : missing;

    // Find the selected quote in the original request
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
                after: originalText.slice(
                    quoteStart + selectedQuote.length
                ),
            }
            : null;

    // Convert the backend structured brief into editable text
    const brief = Object.entries(analysisData.draftBrief ?? {})
        .map(([heading, value]) => `${heading}\n${value}`)
        .join('\n\n');

    const [editedBrief, setEditedBrief] = useState(brief);

    const questionsText = questions
        .map((question, index) => `${index + 1}. ${question}`)
        .join('\n');

    const clarityScore = analysisData.clarityScore ?? 0;

    const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

    const downloadPDF = async () => {
        setIsGeneratingPDF(true);

        try {
            const pdf = new jsPDF({
                orientation: "portrait",
                unit: "mm",
                format: "a4",
            });

            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();

            const margin = 16;
            const contentWidth = pageWidth - margin * 2;
            const bottomLimit = pageHeight - 20;

            let y = 18;

            const colors = {
                dark: [25, 45, 39] as [number, number, number],
                green: [35, 125, 88] as [number, number, number],
                lightGreen: [231, 245, 237] as [number, number, number],
                yellow: [255, 245, 204] as [number, number, number],
                red: [190, 75, 75] as [number, number, number],
                lightRed: [253, 237, 235] as [number, number, number],
                gray: [105, 115, 110] as [number, number, number],
                lightGray: [245, 247, 245] as [number, number, number],
                border: [222, 229, 224] as [number, number, number],
                white: [255, 255, 255] as [number, number, number],
            };

            const addNewPage = () => {
                pdf.addPage();
                y = 18;
            };

            const ensureSpace = (height: number) => {
                if (y + height > bottomLimit) {
                    addNewPage();
                }
            };

            const addText = (
                text: string,
                x: number,
                maxWidth: number,
                fontSize = 9,
                lineHeight = 4.5,
                color: [number, number, number] = colors.dark
            ) => {
                pdf.setFont("helvetica", "normal");
                pdf.setFontSize(fontSize);
                pdf.setTextColor(...color);

                const lines = pdf.splitTextToSize(
                    String(text || ""),
                    maxWidth
                );

                lines.forEach((line: string) => {
                    ensureSpace(lineHeight);

                    pdf.text(line, x, y);
                    y += lineHeight;
                });

                return lines.length * lineHeight;
            };

            const addSectionTitle = (title: string) => {
                ensureSpace(14);

                y += 3;

                pdf.setFont("helvetica", "bold");
                pdf.setFontSize(13);
                pdf.setTextColor(...colors.dark);

                pdf.text(title, margin, y);

                y += 3;

                pdf.setDrawColor(...colors.border);
                pdf.setLineWidth(0.3);
                pdf.line(margin, y, pageWidth - margin, y);

                y += 7;
            };

            const addCard = (
                x: number,
                cardY: number,
                width: number,
                height: number,
                background: [number, number, number] = colors.lightGray
            ) => {
                pdf.setFillColor(...background);
                pdf.setDrawColor(...colors.border);
                pdf.setLineWidth(0.2);

                pdf.roundedRect(
                    x,
                    cardY,
                    width,
                    height,
                    2,
                    2,
                    "FD"
                );
            };

            const addRequirementSection = (
                title: string,
                items: RequirementItem[],
                accent: [number, number, number],
                background: [number, number, number]
            ) => {
                if (!items || items.length === 0) return;

                addSectionTitle(`${title} (${items.length})`);

                items.forEach((item) => {
                    const itemTitle = item.title || "Requirement";
                    const quote = item.quote || "";
                    const reason = item.reason || "";

                    pdf.setFont("helvetica", "bold");
                    pdf.setFontSize(9);

                    const titleLines = pdf.splitTextToSize(
                        itemTitle,
                        contentWidth - 12
                    );

                    pdf.setFont("helvetica", "normal");
                    pdf.setFontSize(8);

                    const quoteLines = quote
                        ? pdf.splitTextToSize(
                            `"${quote}"`,
                            contentWidth - 12
                        )
                        : [];

                    const reasonLines = reason
                        ? pdf.splitTextToSize(
                            reason,
                            contentWidth - 12
                        )
                        : [];

                    const cardHeight =
                        9 +
                        titleLines.length * 4.2 +
                        quoteLines.length * 3.8 +
                        reasonLines.length * 3.8;

                    ensureSpace(cardHeight + 4);

                    const cardY = y;

                    addCard(
                        margin,
                        cardY,
                        contentWidth,
                        cardHeight,
                        background
                    );

                    pdf.setFillColor(...accent);
                    pdf.roundedRect(
                        margin,
                        cardY,
                        1.5,
                        cardHeight,
                        0.5,
                        0.5,
                        "F"
                    );

                    let textY = cardY + 6;

                    pdf.setFont("helvetica", "bold");
                    pdf.setFontSize(9);
                    pdf.setTextColor(...colors.dark);

                    titleLines.forEach((line: string) => {
                        pdf.text(line, margin + 6, textY);
                        textY += 4.2;
                    });

                    if (quoteLines.length > 0) {
                        pdf.setFont("helvetica", "italic");
                        pdf.setFontSize(8);
                        pdf.setTextColor(...colors.gray);

                        quoteLines.forEach((line: string) => {
                            pdf.text(line, margin + 6, textY);
                            textY += 3.8;
                        });
                    }

                    if (reasonLines.length > 0) {
                        pdf.setFont("helvetica", "normal");
                        pdf.setFontSize(8);
                        pdf.setTextColor(...colors.gray);

                        reasonLines.forEach((line: string) => {
                            pdf.text(line, margin + 6, textY);
                            textY += 3.8;
                        });
                    }

                    y = cardY + cardHeight + 4;
                });

                y += 2;
            };

            // --------------------------------
            // HEADER
            // --------------------------------

            pdf.setFillColor(...colors.dark);
            pdf.rect(0, 0, pageWidth, 35, "F");

            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(19);
            pdf.setTextColor(...colors.white);

            pdf.text("BriefReady", margin, 15);

            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(9);
            pdf.setTextColor(220, 235, 225);

            pdf.text(
                "PROJECT REQUIREMENTS ANALYSIS REPORT",
                margin,
                23
            );

            pdf.setFontSize(8);
            pdf.text(
                `Generated: ${new Date().toLocaleDateString("en-IN")}`,
                pageWidth - margin,
                30,
                { align: "right" }
            );

            y = 43;

            // --------------------------------
            // PROJECT OVERVIEW
            // --------------------------------

            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(16);
            pdf.setTextColor(...colors.dark);

            pdf.text(
                analysisData.projectType || "Project Analysis",
                margin,
                y
            );

            y += 10;

            // --------------------------------
            // SUMMARY CARDS
            // --------------------------------

            const summaryCards = [
                {
                    label: "CLARITY SCORE",
                    value: `${analysisData.clarityScore}%`,
                    background: colors.lightGreen,
                },
                {
                    label: "CONFIRMED",
                    value: String(confirmed.length),
                    background: colors.lightGreen,
                },
                {
                    label: "UNCLEAR",
                    value: String(unclear.length),
                    background: colors.yellow,
                },
                {
                    label: "MISSING",
                    value: String(missing.length),
                    background: colors.lightRed,
                },
            ];

            const gap = 3;
            const cardWidth = (contentWidth - gap * 3) / 4;
            const summaryY = y;
            const summaryHeight = 23;

            summaryCards.forEach((card, index) => {
                const x =
                    margin + index * (cardWidth + gap);

                addCard(
                    x,
                    summaryY,
                    cardWidth,
                    summaryHeight,
                    card.background
                );

                pdf.setFont("helvetica", "normal");
                pdf.setFontSize(6.5);
                pdf.setTextColor(...colors.gray);

                pdf.text(card.label, x + 3, summaryY + 7);

                pdf.setFont("helvetica", "bold");
                pdf.setFontSize(13);
                pdf.setTextColor(...colors.dark);

                pdf.text(card.value, x + 3, summaryY + 17);
            });

            y += summaryHeight + 10;

            // --------------------------------
            // ORIGINAL CLIENT REQUEST
            // --------------------------------

            addSectionTitle("Original Client Request");

            const validRanges: {
                start: number;
                end: number;
                status: "CONFIRMED" | "UNCLEAR";
            }[] = [];

            const collectRanges = (
                items: typeof analysisData.confirmed,
                status: "CONFIRMED" | "UNCLEAR"
            ) => {
                items.forEach((item) => {
                    if (
                        item.quoteVerified &&
                        item.quote &&
                        item.startIndex !== null &&
                        item.endIndex !== null &&
                        item.startIndex >= 0 &&
                        item.endIndex <= originalText.length &&
                        item.startIndex < item.endIndex &&
                        originalText.slice(
                            item.startIndex,
                            item.endIndex
                        ) === item.quote
                    ) {
                        validRanges.push({
                            start: item.startIndex,
                            end: item.endIndex,
                            status,
                        });
                    }
                });
            };

            collectRanges(analysisData.confirmed, "CONFIRMED");
            collectRanges(analysisData.unclear, "UNCLEAR");

            validRanges.sort((a, b) => a.start - b.start);

            const fontSize = 9;
            const lineHeight = 5;
            const textX = margin + 5;
            const maxTextWidth = contentWidth - 10;

            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(fontSize);

            type RequestCharacter = {
                char: string;
                width: number;
                status: "CONFIRMED" | "UNCLEAR" | null;
            };

            const requestLines: RequestCharacter[][] = [];
            let currentLine: RequestCharacter[] = [];
            let currentWidth = 0;

            for (let i = 0; i < originalText.length; i++) {
                const char = originalText[i];

                if (char === "\r") continue;

                if (char === "\n") {
                    requestLines.push(currentLine);
                    currentLine = [];
                    currentWidth = 0;
                    continue;
                }

                let status: "CONFIRMED" | "UNCLEAR" | null = null;

                const matchingRange = validRanges.find(
                    (range) => i >= range.start && i < range.end
                );

                if (matchingRange) {
                    status = matchingRange.status;
                }

                const charWidth = pdf.getTextWidth(char);

                if (
                    currentWidth + charWidth > maxTextWidth &&
                    currentLine.length > 0
                ) {
                    requestLines.push(currentLine);
                    currentLine = [];
                    currentWidth = 0;
                }

                currentLine.push({
                    char,
                    width: charWidth,
                    status,
                });

                currentWidth += charWidth;
            }

            if (currentLine.length > 0) {
                requestLines.push(currentLine);
            }

            if (requestLines.length === 0) {
                requestLines.push([]);
            }

            requestLines.forEach((line) => {
                ensureSpace(lineHeight + 2);

                const lineY = y;

                // Background for original request line
                pdf.setFillColor(...colors.lightGray);
                pdf.roundedRect(
                    margin,
                    lineY - 3.5,
                    contentWidth,
                    lineHeight + 1,
                    1,
                    1,
                    "F"
                );

                let x = textX;

                line.forEach((item) => {
                    if (item.status === "CONFIRMED") {
                        pdf.setFillColor(...colors.lightGreen);
                        pdf.rect(
                            x,
                            lineY - 3.2,
                            item.width,
                            lineHeight,
                            "F"
                        );
                    } else if (item.status === "UNCLEAR") {
                        pdf.setFillColor(...colors.yellow);
                        pdf.rect(
                            x,
                            lineY - 3.2,
                            item.width,
                            lineHeight,
                            "F"
                        );
                    }

                    pdf.setFont("helvetica", "normal");
                    pdf.setFontSize(fontSize);
                    pdf.setTextColor(...colors.dark);

                    pdf.text(item.char, x, lineY);

                    x += item.width;
                });

                y += lineHeight + 2;
            });

            y += 5;

            // Highlight legend
            pdf.setFontSize(7);
            pdf.setTextColor(...colors.gray);

            pdf.setFillColor(...colors.lightGreen);
            pdf.rect(margin, y - 2.5, 4, 3, "F");

            pdf.text("Confirmed", margin + 6, y);

            pdf.setFillColor(...colors.yellow);
            pdf.rect(margin + 32, y - 2.5, 4, 3, "F");

            pdf.text("Needs clarification", margin + 38, y);

            y += 9;

            // --------------------------------
            // REQUIREMENTS
            // --------------------------------

            addRequirementSection(
                "Confirmed Requirements",
                confirmed,
                colors.green,
                colors.lightGreen
            );

            addRequirementSection(
                "Unclear Requirements",
                unclear,
                [190, 145, 35],
                colors.yellow
            );

            addRequirementSection(
                "Missing Requirements",
                missing,
                colors.red,
                colors.lightRed
            );

            // --------------------------------
            // STRUCTURED PROJECT BRIEF
            // --------------------------------

            if (editedBrief.trim()) {
                addSectionTitle("Structured Project Brief");

                const briefLines = editedBrief
                    .split("\n")
                    .map((line) => line.trim());

                briefLines.forEach((line) => {
                    if (!line) {
                        y += 2;
                        return;
                    }

                    const isHeading =
                        Object.keys(analysisData.draftBrief || {}).some(
                            (key) =>
                                key.toLowerCase() === line.toLowerCase()
                        );

                    if (isHeading) {
                        ensureSpace(9);

                        pdf.setFont("helvetica", "bold");
                        pdf.setFontSize(9);
                        pdf.setTextColor(...colors.green);

                        pdf.text(line, margin + 2, y);

                        y += 5;
                    } else {
                        addText(
                            line,
                            margin + 3,
                            contentWidth - 6,
                            8.5,
                            4.2,
                            colors.dark
                        );
                    }
                });

                y += 5;
            }

            // --------------------------------
            // DELIVERABLES CHECKLIST
            // --------------------------------

            if (deliverables.length > 0) {
                addSectionTitle("Deliverables Checklist");

                deliverables.forEach((item) => {
                    ensureSpace(9);

                    const isCompleted = checkedItems.includes(item);

                    pdf.setDrawColor(
                        ...(isCompleted ? colors.green : colors.gray)
                    );

                    pdf.setLineWidth(0.4);
                    pdf.rect(margin + 1, y - 3, 3.5, 3.5);

                    if (isCompleted) {
                        pdf.setFillColor(...colors.lightGreen);
                        pdf.rect(margin + 1, y - 3, 3.5, 3.5, "F");

                        pdf.setFont("helvetica", "bold");
                        pdf.setFontSize(7);
                        pdf.setTextColor(...colors.green);

                        pdf.text("✓", margin + 1.5, y - 0.3);
                    }

                    addText(
                        item,
                        margin + 8,
                        contentWidth - 10,
                        8.5,
                        4.2,
                        colors.dark
                    );

                    y += 2;
                });

                y += 4;
            }

            // --------------------------------
            // RISK FLAGS
            // --------------------------------

            if (detectedFlags.length > 0) {
                addSectionTitle("Detected Terms & Risk Flags");

                detectedFlags.forEach((flag) => {
                    const flagText = `${flag.type}: ${flag.match}`;

                    ensureSpace(12);

                    addCard(
                        margin,
                        y - 2,
                        contentWidth,
                        10,
                        colors.yellow
                    );

                    pdf.setFont("helvetica", "bold");
                    pdf.setFontSize(8.5);
                    pdf.setTextColor(...colors.dark);

                    pdf.text(flagText, margin + 4, y + 2);

                    y += 5;

                    if (flag.note) {
                        addText(
                            flag.note,
                            margin + 4,
                            contentWidth - 8,
                            7.5,
                            3.5,
                            colors.gray
                        );
                    }

                    y += 5;
                });
            }

            // --------------------------------
            // CLIENT QUESTIONS
            // --------------------------------

            if (questions.length > 0) {
                addSectionTitle("Questions for Your Client");

                questions.forEach((question, index) => {
                    ensureSpace(10);

                    pdf.setFont("helvetica", "bold");
                    pdf.setFontSize(8.5);
                    pdf.setTextColor(...colors.green);

                    pdf.text(`${index + 1}.`, margin + 1, y);

                    addText(
                        question,
                        margin + 7,
                        contentWidth - 8,
                        8.5,
                        4.2,
                        colors.dark
                    );

                    y += 2;
                });
            }

            // --------------------------------
            // DISCLAIMER
            // --------------------------------

            ensureSpace(17);

            y += 3;

            addCard(
                margin,
                y,
                contentWidth,
                13,
                colors.lightGray
            );

            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(7.5);
            pdf.setTextColor(...colors.gray);

            pdf.text("REPORT NOTE", margin + 4, y + 4.5);

            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(7);

            pdf.text(
                "This report is AI-generated and should be reviewed with the client before project execution.",
                margin + 4,
                y + 9
            );

            // --------------------------------
            // FOOTERS & PAGE NUMBERS
            // --------------------------------

            const totalPages = pdf.getNumberOfPages();

            for (let page = 1; page <= totalPages; page++) {
                pdf.setPage(page);

                pdf.setDrawColor(...colors.border);
                pdf.setLineWidth(0.3);

                pdf.line(
                    margin,
                    pageHeight - 13,
                    pageWidth - margin,
                    pageHeight - 13
                );

                pdf.setFont("helvetica", "normal");
                pdf.setFontSize(7);
                pdf.setTextColor(...colors.gray);

                pdf.text(
                    "Generated by BriefReady",
                    margin,
                    pageHeight - 8
                );

                pdf.text(
                    `Page ${page} of ${totalPages}`,
                    pageWidth - margin,
                    pageHeight - 8,
                    { align: "right" }
                );
            }

            // --------------------------------
            // DOWNLOAD
            // --------------------------------

            const date = new Date();
            const dateString = [
                date.getFullYear(),
                String(date.getMonth() + 1).padStart(2, "0"),
                String(date.getDate()).padStart(2, "0"),
            ].join("-");

            pdf.save(`BriefReady-Report-${dateString}.pdf`);

        } catch (error) {
            console.error("PDF generation failed:", error);
            alert("Unable to generate the PDF. Please try again.");
        } finally {
            setIsGeneratingPDF(false);
        }
    };

    // Copy content to clipboard
    const copyText = async (text: string, label: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(label);
            setTimeout(() => setCopied(''), 1800);
        } catch {
            alert('Unable to copy. Please try again.');
        }
    };

    // Highlight the original client statement
    const highlightQuote = (quote: string) => {
        if (!quote) return;

        setSelectedQuote(quote);

        setTimeout(() => {
            document.getElementById('original-request')?.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            });
        }, 50);
    };

    return (
        <main className="min-h-screen bg-[#F3F0E7] px-4 py-8 sm:px-8">

            <div className="mx-auto max-w-7xl">

                {/* Header */}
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

                    <div className="flex flex-wrap items-center gap-3">

                        <button
                            onClick={downloadPDF}
                            disabled={isGeneratingPDF}
                            className="rounded-full bg-[#075B53] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#06443F] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isGeneratingPDF
                                ? 'Generating PDF...'
                                : '↓ Download PDF'}
                        </button>

                        <button
                            onClick={onNewRequest}
                            className="rounded-full border border-[#075B53] px-5 py-2.5 text-sm font-semibold text-[#075B53] hover:bg-[#D8F1E9]"
                        >
                            + New Request
                        </button>

                    </div>

                </header>

                {/* Main Analysis */}
                <div className="grid gap-6 lg:grid-cols-3">

                    {/* Original Request */}
                    <section
                        id="original-request"
                        className="rounded-3xl border border-[#E4E2D9] bg-white p-6 lg:col-span-1"
                    >

                        <h2 className="text-lg font-bold text-[#202B2A]">
                            Original Client Request
                        </h2>

                        <p className="mb-5 mt-1 text-xs text-[#929992]">
                            Your original message, preserved for reference.
                        </p>

                        <div className="whitespace-pre-wrap rounded-2xl bg-[#F8F7F2] p-4 text-sm leading-7 text-[#46514E]">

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

                        <p className="mt-4 text-xs text-[#929992]">
                            Select a requirement's quote to locate it in the original request.
                        </p>

                    </section>

                    {/* Analysis Results */}
                    <section className="rounded-3xl border border-[#E4E2D9] bg-white p-6 lg:col-span-2">

                        <div className="flex flex-wrap items-center justify-between gap-4">

                            <div>

                                <p className="text-xs font-bold uppercase tracking-wider text-[#929992]">
                                    AI Clarity Score
                                </p>

                                <div className="mt-2 flex items-baseline gap-2">

                                    <span className="text-5xl font-bold text-[#075B53]">
                                        {clarityScore}
                                    </span>

                                    <span className="text-lg text-[#929992]">
                                        /100
                                    </span>

                                </div>

                            </div>

                            <div className="flex h-20 w-20 items-center justify-center rounded-full border-[8px] border-[#D8F1E9]">

                                <span className="text-sm font-bold text-[#075B53]">
                                    {clarityScore}%
                                </span>

                            </div>

                        </div>

                        {/* Requirement Counts */}
                        <div className="mt-6 grid grid-cols-3 gap-3">

                            {[
                                {
                                    label: 'Confirmed',
                                    count: confirmed.length,
                                    color: 'text-[#075B53]',
                                    bg: 'bg-[#D8F1E9]',
                                },
                                {
                                    label: 'Unclear',
                                    count: unclear.length,
                                    color: 'text-[#9A6A13]',
                                    bg: 'bg-[#FBF0D7]',
                                },
                                {
                                    label: 'Missing',
                                    count: missing.length,
                                    color: 'text-[#B45D4B]',
                                    bg: 'bg-[#FBE8E3]',
                                },
                            ].map((item) => (

                                <div
                                    key={item.label}
                                    className={`${item.bg} rounded-2xl p-4 text-center`}
                                >

                                    <p className={`text-2xl font-bold ${item.color}`}>
                                        {item.count}
                                    </p>

                                    <p className={`mt-1 text-xs font-semibold ${item.color}`}>
                                        {item.label}
                                    </p>

                                </div>

                            ))}

                        </div>

                        {/* Tabs */}
                        <div className="mt-8 flex flex-wrap gap-2 border-b border-[#E8E9E3] pb-3">

                            {(['CONFIRMED', 'UNCLEAR', 'MISSING'] as const).map((tab) => (

                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${activeTab === tab
                                        ? 'bg-[#075B53] text-white'
                                        : 'bg-[#F3F0E7] text-[#64716D] hover:bg-[#D8F1E9]'
                                        }`}
                                >
                                    {tab}
                                </button>

                            ))}

                        </div>

                        {/* Requirements */}
                        <div className="mt-5 space-y-3">

                            {requirements.length === 0 ? (

                                <div className="rounded-2xl bg-[#F8F7F2] p-5 text-sm text-[#64716D]">
                                    No {activeTab.toLowerCase()} requirements were identified.
                                </div>

                            ) : (

                                requirements.map((item, index) => (

                                    <div
                                        key={index}
                                        className="rounded-2xl border border-[#E8E9E3] p-4"
                                    >

                                        <div className="flex items-start justify-between gap-3">

                                            <p className="text-sm font-semibold text-[#202B2A]">
                                                {item.title}
                                            </p>

                                            <span className="text-xs text-[#929992]">
                                                #{index + 1}
                                            </span>

                                        </div>

                                        {item.quote && (

                                            <button
                                                onClick={() => highlightQuote(item.quote)}
                                                className="mt-2 text-left text-xs italic text-[#075B53] hover:underline"
                                            >
                                                “{item.quote}” ↗
                                            </button>

                                        )}

                                        {item.reason && (

                                            <p className="mt-2 text-xs leading-5 text-[#64716D]">
                                                {item.reason}
                                            </p>

                                        )}

                                    </div>

                                ))

                            )}

                        </div>

                    </section>

                </div>

                {/* Structured Brief */}
                <section className="mt-6 rounded-3xl border border-[#E4E2D9] bg-white p-6 sm:p-8">

                    <div className="flex flex-wrap items-center justify-between gap-3">

                        <div>

                            <p className="text-xs font-bold uppercase tracking-widest text-[#075B53]">
                                Ready for Review
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-[#202B2A]">
                                Structured Project Brief
                            </h2>

                        </div>

                        <button
                            onClick={() => copyText(editedBrief, 'brief')}
                            className="rounded-full bg-[#075B53] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#06443F]"
                        >
                            {copied === 'brief' ? 'Copied!' : 'Copy Brief'}
                        </button>

                    </div>

                    <textarea
                        value={editedBrief}
                        onChange={(e) => setEditedBrief(e.target.value)}
                        rows={12}
                        className="mt-6 w-full resize-y rounded-2xl border border-[#E8E9E3] bg-[#F8F7F2] p-5 text-sm leading-7 text-[#46514E] outline-none transition focus:border-[#075B53] focus:ring-2 focus:ring-[#D8F1E9]"
                    />

                </section>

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
                                width: `${deliverables.length
                                    ? (checkedItems.length / deliverables.length) * 100
                                    : 0
                                    }%`,
                            }}
                        />

                    </div>

                    <div className="mt-6 space-y-3">

                        {deliverables.length === 0 ? (

                            <p className="rounded-2xl bg-[#F8F7F2] p-4 text-sm text-[#64716D]">
                                No deliverables were generated.
                            </p>

                        ) : (

                            deliverables.map((item, index) => {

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

                            })

                        )}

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
                                No risk flags were detected.
                            </p>

                        </div>

                    ) : (

                        <div className="mt-6 space-y-3">

                            {detectedFlags.map((flag, index) => (

                                <div
                                    key={`${flag.type}-${index}`}
                                    className="flex flex-col gap-3 rounded-2xl border border-[#E8E9E3] bg-[#F8F7F2] p-4 sm:flex-row sm:items-center sm:justify-between"
                                >

                                    <div>

                                        <div className="flex flex-wrap items-center gap-2">

                                            <span className="font-bold text-[#202B2A]">
                                                {flag.type}
                                            </span>

                                            <span className="rounded-full bg-[#FBF0D7] px-3 py-1 text-[10px] font-bold text-[#9A6A13]">
                                                Review Required
                                            </span>

                                        </div>

                                        <p className="mt-2 text-sm leading-6 text-[#64716D]">
                                            {flag.match && (
                                                <span className="mr-2 font-semibold text-[#075B53]">
                                                    {flag.match}
                                                </span>
                                            )}
                                            {flag.note}
                                        </p>

                                    </div>

                                    <button
                                        onClick={() =>
                                            copyText(
                                                `Please clarify: ${flag.match}. ${flag.note}`,
                                                `flag-${index}`
                                            )
                                        }
                                        className="shrink-0 rounded-full border border-[#075B53] px-4 py-2 text-xs font-semibold text-[#075B53] hover:bg-[#D8F1E9]"
                                    >
                                        {copied === `flag-${index}` ? 'Copied!' : 'Copy Question'}
                                    </button>

                                </div>

                            ))}

                        </div>

                    )}

                </section>

                {/* Questions for Client */}
                <section className="mt-6 rounded-3xl border border-[#E4E2D9] bg-white p-6 sm:p-8">

                    <div className="flex flex-wrap items-center justify-between gap-3">

                        <div>

                            <p className="text-xs font-bold uppercase tracking-widest text-[#B1842D]">
                                Next Steps
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-[#202B2A]">
                                Questions for Your Client
                            </h2>

                        </div>

                        <button
                            onClick={() => copyText(questionsText, 'questions')}
                            className="rounded-full border border-[#075B53] px-5 py-2.5 text-sm font-semibold text-[#075B53] hover:bg-[#D8F1E9]"
                        >
                            {copied === 'questions' ? 'Copied!' : 'Copy Questions'}
                        </button>

                    </div>

                    <div className="mt-5 space-y-3">

                        {questions.length === 0 ? (

                            <p className="rounded-2xl bg-[#F8F7F2] p-4 text-sm text-[#64716D]">
                                No additional client questions were generated.
                            </p>

                        ) : (

                            questions.map((question, index) => (

                                <div
                                    key={index}
                                    className="flex items-center justify-between gap-4 rounded-2xl bg-[#F8F7F2] p-4"
                                >

                                    <div className="flex items-start gap-3">

                                        <span className="font-bold text-[#075B53]">
                                            {index + 1}.
                                        </span>

                                        <p className="text-sm text-[#46514E]">
                                            {question}
                                        </p>

                                    </div>

                                    <button
                                        onClick={() =>
                                            copyText(question, `question-${index}`)
                                        }
                                        className="flex shrink-0 items-center gap-1 rounded-full border border-[#D8D9D0] px-3 py-2 text-xs font-semibold text-[#075B53] transition hover:bg-[#D8F1E9]"
                                    >

                                        <span className="material-symbols-outlined text-sm">
                                            {copied === `question-${index}`
                                                ? 'check'
                                                : 'content_copy'}
                                        </span>

                                        {copied === `question-${index}`
                                            ? 'Copied'
                                            : 'Copy'}

                                    </button>

                                </div>

                            ))

                        )}

                    </div>

                </section>

                {/* Footer */}
                <p className="py-8 text-center text-xs text-[#929992]">
                    Analysis mode: {analysisData.aiMode === 'SLM_LIVE'
                        ? 'Live AI Analysis'
                        : 'Rule-Based Fallback'}
                    {' '}| BriefReady
                </p>

            </div>

        </main>
    );
}