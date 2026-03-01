"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
    LucideIcon,
    Zap,
    Clock,
    Shuffle,
    EyeOff,
    Save,
    Rocket,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface CandidateInfo {
    firstName: string;
    lastName: string;
    role: string;
    experience: string;
}

export interface StatConfig {
    val: string;
    label: string;
    color: string;
}

export interface RuleConfig {
    icon: LucideIcon;
    color: string;
    bg: string;
    title: string;
    desc: string;
}

export interface StepIndicatorConfig {
    totalSteps: number;
    completedSteps: number;
    currentStep: number; // zero-based
}

export interface InstructionsPageConfig {
    brandName: string;
    pageTitle: string;
    pageSubtitle: string;
    badgeLabel: string;
    stats: StatConfig[];
    rules: RuleConfig[];
    steps: StepIndicatorConfig;
    ctaLabel: string;
    nextRoute: string;
    candidate: CandidateInfo;
    /** Optional callback fired with the start timestamp when CTA is clicked */
    onStart?: (startedAt: Date) => void;
}

// ─── Default Config ────────────────────────────────────────────────────────────

export const DEFAULT_CONFIG: InstructionsPageConfig = {
    brandName: "CodeScreen",
    pageTitle: "Before you begin",
    pageSubtitle: "Read all rules carefully before starting the test",
    badgeLabel: "📋 Interview Guidelines",
    stats: [
        { val: "20", label: "MCQ Questions", color: "text-emerald-400" },
        { val: "2", label: "DSA Problems", color: "text-violet-400" },
        { val: "90m", label: "Total Time", color: "text-amber-400" },
    ],
    rules: [
        {
            icon: Clock,
            color: "text-emerald-400",
            bg: "bg-emerald-400/10",
            title: "Time Limit",
            desc: "60 min for MCQs and 30 min for DSA. Timer starts automatically. Unanswered questions are marked as skipped.",
        },
        {
            icon: Shuffle,
            color: "text-violet-400",
            bg: "bg-violet-400/10",
            title: "Dynamic Questions",
            desc: "All 20 MCQ and 2 DSA questions are generated based on your selected profile, role, and experience level.",
        },
        {
            icon: EyeOff,
            color: "text-red-400",
            bg: "bg-red-400/10",
            title: "No Tab Switching",
            desc: "Do not switch browser tabs or open new windows. Suspicious activity may result in automatic submission.",
        },
        {
            icon: Save,
            color: "text-amber-400",
            bg: "bg-amber-400/10",
            title: "Auto-Save",
            desc: "Answers are saved automatically. Navigate between MCQ questions freely before final submission.",
        },
    ],
    steps: {
        totalSteps: 4,
        completedSteps: 2,
        currentStep: 2,
    },
    ctaLabel: "Start Test Now",
    nextRoute: "/mcq",
    candidate: {
        firstName: "Candidate",
        lastName: "",
        role: "Software Engineer",
        experience: "Mid-level",
    },
};

// ─── Sub-components ────────────────────────────────────────────────────────────

function StatCard({ stat }: { stat: StatConfig }) {
    return (
        <div className="bg-[#131320] border border-[#1e1e32] rounded-xl p-3.5 text-center">
            <div className={`text-2xl font-black ${stat.color}`}>{stat.val}</div>
            <div className="text-xs text-zinc-600 mt-0.5 tracking-wide">{stat.label}</div>
        </div>
    );
}

function RuleCard({ rule }: { rule: RuleConfig }) {
    const Icon = rule.icon;
    return (
        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#131320] border border-[#1e1e32]">
            <div className={`w-8 h-8 rounded-lg ${rule.bg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-4 h-4 ${rule.color}`} />
            </div>
            <div>
                <p className="text-sm font-bold text-white">{rule.title}</p>
                <p className="text-xs text-zinc-500 mt-0.5 leading-relaxed">{rule.desc}</p>
            </div>
        </div>
    );
}

function StepDots({ config }: { config: StepIndicatorConfig }) {
    const { totalSteps, completedSteps, currentStep } = config;
    return (
        <div className="flex justify-center gap-2 mt-5">
            {Array.from({ length: totalSteps }, (_, i) => {
                const isActive = i === currentStep;
                const isCompleted = i < completedSteps;
                const cls = isActive
                    ? "w-6 bg-[#00e5a0]"
                    : isCompleted
                        ? "w-1.5 bg-[#00e5a0]/50"
                        : "w-1.5 bg-[#1e1e32]";
                return <div key={i} className={`h-1.5 rounded-full transition-all ${cls}`} />;
            })}
        </div>
    );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

interface InstructionsPageProps {
    config?: Partial<InstructionsPageConfig>;
}

export default function InstructionsPage({ config: overrides }: InstructionsPageProps = {}) {
    const config: InstructionsPageConfig = { ...DEFAULT_CONFIG, ...overrides };

    const router = useRouter();

    // ── Local state — no external store ──
    const [candidate] = useState<CandidateInfo>(config.candidate);
    const [loading, setLoading] = useState(false);
    // startTime is stored locally; pass it up via config.onStart if you need it elsewhere
    const [, setStartTime] = useState<Date | null>(null);

    const fullName = `${candidate.firstName} ${candidate.lastName}`.trim() || "Candidate";
    const initials = (candidate.firstName?.[0] ?? "C").toUpperCase();

    const handleStart = () => {
        const now = new Date();
        setStartTime(now);
        setLoading(true);
        config.onStart?.(now);
        router.push(config.nextRoute);
    };

    return (
        <div className="grain min-h-screen flex items-center justify-center px-4 py-10 relative">
            <div className="glow-blob-1" />
            <div className="glow-blob-2" />

            <div className="relative z-10 w-full max-w-[640px] animate-fade-up">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

                <div className="rounded-2xl border border-[#1e1e32] bg-[#0c0c15] overflow-hidden shadow-2xl shadow-black/60">

                    {/* ── Header ─────────────────────────────────────────────────── */}
                    <div className="px-8 pt-8 pb-6 border-b border-[#1e1e32] relative overflow-hidden">
                        <div
                            className="absolute inset-0"
                            style={{
                                background: "radial-gradient(ellipse at top, rgba(0,229,160,0.08) 0%, transparent 60%)",
                            }}
                        />
                        <div className="relative z-10">
                            {/* Brand */}
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-emerald-400 flex items-center justify-center">
                                    <Zap className="w-3.5 h-3.5 text-white" />
                                </div>
                                <span className="text-sm font-bold text-zinc-300">{config.brandName}</span>
                            </div>

                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 bg-emerald-400/10 border border-emerald-400/25 rounded-full px-3 py-1.5 text-xs font-bold text-emerald-400 tracking-wide mb-3">
                                {config.badgeLabel}
                            </div>

                            <h1 className="text-2xl font-bold text-white mb-1">{config.pageTitle}</h1>
                            <p className="text-sm text-zinc-500">{config.pageSubtitle}</p>
                        </div>
                    </div>

                    {/* ── Body ───────────────────────────────────────────────────── */}
                    <div className="px-8 py-6 space-y-5">

                        {/* Stats — columns auto-scale with array length */}
                        <div
                            className="grid gap-3"
                            style={{ gridTemplateColumns: `repeat(${config.stats.length}, minmax(0, 1fr))` }}
                        >
                            {config.stats.map((stat) => (
                                <StatCard key={stat.label} stat={stat} />
                            ))}
                        </div>

                        {/* Rules */}
                        <div className="space-y-2.5">
                            {config.rules.map((rule) => (
                                <RuleCard key={rule.title} rule={rule} />
                            ))}
                        </div>

                        {/* Candidate preview */}
                        <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#131320] border border-[#1e1e32]">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-600 to-emerald-400 flex items-center justify-center text-white font-black text-sm flex-shrink-0">
                                {initials}
                            </div>
                            <div>
                                <p className="text-sm font-bold text-white">{fullName}</p>
                                <p className="text-xs text-zinc-500">{candidate.role} · {candidate.experience}</p>
                            </div>
                            <div className="ml-auto">
                                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/25 text-emerald-400">
                                    Ready
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* ── Footer ─────────────────────────────────────────────────── */}
                    <div className="px-8 pb-8">
                        <button
                            onClick={handleStart}
                            disabled={loading}
                            className="group w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-violet-700 text-white font-bold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            <Rocket className="w-4 h-4" />
                            {loading ? "Starting…" : config.ctaLabel}
                        </button>

                        <StepDots config={config.steps} />
                    </div>

                </div>
            </div>
        </div>
    );
}