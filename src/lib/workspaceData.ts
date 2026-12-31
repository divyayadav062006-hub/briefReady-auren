export interface SampleProject {
    title: string;
    description: string;
    icon: string;
    accent: "mint" | "gold" | "aqua";
    request: string;
}

export const sampleProjects: SampleProject[] = [
    {
        title: "Website Project",
        description:
            "5-page responsive business site with contact forms and pricing.",
        icon: "language",
        accent: "mint",
        request:
            "Need a modern responsive website for our business. Around 5 pages. Should include contact forms and a pricing section. Need it done ASAP. Budget is approximately ₹50,000.",
    },
    {
        title: "E-commerce Store",
        description:
            "Clothing storefront with product listings, payments and accounts.",
        icon: "shopping_bag",
        accent: "gold",
        request:
            "I need a modern e-commerce website for my clothing brand. It should have product listings, payment integration, customer accounts, and a launch within two months.",
    },
    {
        title: "Mobile Application",
        description:
            "iOS & Android booking app with push reminders and class slots.",
        icon: "smartphone",
        accent: "aqua",
        request:
            "Need a fitness booking mobile app for both iOS and Android. Users should browse classes, book slots, and get push reminders. Budget around ₹2,50,000.",
    },
];

export interface ExtractedItem {
    category: string;
    requirement: string;
    status: "CONFIRMED" | "UNCLEAR" | "MISSING";
    quote: string | null;
    quoteVerified: boolean;
    reason: string;
    startIndex: number | null;
    endIndex: number | null;
}

export interface RuleFlag {
    type: string;
    match: string;
    note: string;
}

export interface AnalyzeResponse {
    originalText: string;
    projectType: string;
    clarityScore: number;
    aiMode: "SLM_LIVE" | "RULE_FALLBACK";
    ruleFlags: RuleFlag[];
    checklistItems: string[];
    confirmed: ExtractedItem[];
    unclear: ExtractedItem[];
    missing: ExtractedItem[];
    draftBrief: Record<string, string>;
    deliverablesChecklist: string[];
    clientQuestions: string[];
}