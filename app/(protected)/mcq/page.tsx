"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, SkipForward, CheckCircle2, Flag } from "lucide-react";

import TopNav from "@/components/TopNav";
import { MCQ_QUESTIONS } from "@/data";
import { useTimer } from "@/useTimer";

// ─── Types ────────────────────────────────────────────────────────────────────

type Difficulty = "easy" | "medium" | "hard";

type AnswerMap = Record<number, number>; // questionIndex → optionIndex

// ─── Constants ────────────────────────────────────────────────────────────────

const DIFF_STYLES: Record<Difficulty, string> = {
    easy: "bg-emerald-400/10 text-emerald-400 border-emerald-400/25",
    medium: "bg-amber-400/10  text-amber-400  border-amber-400/25",
    hard: "bg-red-400/10   text-red-400   border-red-400/25",
};

const TOTAL = MCQ_QUESTIONS.length;

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MCQPage() {
    const router = useRouter();

    // ── Local state (no store) ──
    const [answers, setAnswers] = useState<AnswerMap>({});
    const [skipped, setSkipped] = useState<number[]>([]);
    const [current, setCurrent] = useState(0);
    const [animKey, setAnimKey] = useState(0);

    // ── Helpers ──
    const setAnswer = (qIdx: number, optIdx: number) =>
        setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));

    const addSkipped = (qIdx: number) =>
        setSkipped((prev) => (prev.includes(qIdx) ? prev : [...prev, qIdx]));

    const navigateTo = (idx: number) => {
        if (idx < 0 || idx >= TOTAL) return;
        setCurrent(idx);
        setAnimKey((k) => k + 1);
    };

    const handleSkip = () => {
        addSkipped(current);
        if (current < TOTAL - 1) navigateTo(current + 1);
    };

    const handleFinish = () => router.push("/dsa");

    const handleExpire = useCallback(() => router.push("/dsa"), [router]);
    const { formatted } = useTimer(3600, handleExpire);

    // ── Derived ──
    const q = MCQ_QUESTIONS[current];
    const answeredCount = Object.keys(answers).length;

    const getCellStatus = (i: number) => {
        if (i === current) return "active";
        if (answers[i] !== undefined) return "answered";
        if (skipped.includes(i)) return "skipped";
        return "unanswered";
    };

    // ─── Render ───────────────────────────────────────────────────────────────

    return (
        <div className="grain min-h-screen flex flex-col bg-[#04040a]">
            <div className="glow-blob-1" />
            <div className="glow-blob-2" />

            <TopNav
                timer={formatted}
                badge="MCQ Round"
                badgeVariant="emerald"
                rightSlot={
                    <span className="font-mono text-xs text-zinc-500">
                        {current + 1}/{TOTAL}
                    </span>
                }
            />

            {/* Progress bar */}
            <div className="h-0.5 bg-[#1e1e32] relative z-10">
                <div
                    className="h-full bg-gradient-to-r from-violet-600 to-[#00e5a0] transition-all duration-500"
                    style={{ width: `${((current + 1) / TOTAL) * 100}%` }}
                />
            </div>

            <div className="flex flex-1 relative z-10">

                {/* ── Sidebar ──────────────────────────────────────────────────── */}
                <aside className="w-[300px] flex-shrink-0 border-r border-[#1e1e32] bg-[#0c0c15]
          sticky top-[57px] h-[calc(100vh-57px)] overflow-y-auto flex flex-col p-5 gap-5">

                    {/* Palette */}
                    <div>
                        <p className="text-[10px] font-bold tracking-[2.5px] uppercase text-zinc-600 mb-2.5">
                            Question Palette
                        </p>
                        <div className="grid grid-cols-6 gap-2">
                            {MCQ_QUESTIONS.map((_, i) => {
                                const status = getCellStatus(i);
                                return (
                                    <button
                                        key={i}
                                        onClick={() => navigateTo(i)}
                                        className={clsx(
                                            "aspect-square rounded-lg text-xs font-bold font-mono transition-all duration-150 border",
                                            status === "active" && "bg-violet-600 border-violet-500 text-white",
                                            status === "answered" && "bg-emerald-400/15 border-emerald-400/40 text-emerald-400",
                                            status === "skipped" && "bg-red-400/10 border-red-400/30 text-red-400",
                                            status === "unanswered" && "bg-[#131320] border-[#1e1e32] text-zinc-600 hover:border-[#2a2a42] hover:text-zinc-400",
                                        )}
                                    >
                                        {i + 1}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="space-y-2">
                        <p className="text-[10px] font-bold tracking-[2.5px] uppercase text-zinc-600 mb-1">Legend</p>
                        {[
                            { label: "Answered", cls: "bg-emerald-400/15 border-emerald-400/40" },
                            { label: "Current", cls: "bg-violet-600 border-violet-500" },
                            { label: "Skipped", cls: "bg-red-400/10 border-red-400/30" },
                            { label: "Not visited", cls: "bg-[#131320] border-[#1e1e32]" },
                        ].map((l) => (
                            <div key={l.label} className="flex items-center gap-2">
                                <div className={`w-4 h-4 rounded border ${l.cls} flex-shrink-0`} />
                                <span className="text-xs text-zinc-500">{l.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Progress */}
                    <div className="mt-auto bg-[#131320] border border-[#1e1e32] rounded-xl p-3.5">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-xs text-zinc-600 uppercase tracking-wide">Answered</span>
                            <span className="text-lg font-black text-[#00e5a0]">{answeredCount}/{TOTAL}</span>
                        </div>
                        <div className="h-1.5 bg-[#1e1e32] rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-violet-600 to-[#00e5a0] rounded-full transition-all duration-500"
                                style={{ width: `${(answeredCount / TOTAL) * 100}%` }}
                            />
                        </div>
                    </div>
                </aside>

                {/* ── Main area ────────────────────────────────────────────────── */}
                <main className="flex-1 p-8 max-w-5xl mx-auto w-full">
                    <div key={animKey} className="animate-fade-up">

                        <div className="rounded-2xl border border-[#1e1e32] bg-[#0c0c15] overflow-hidden">

                            {/* Question header */}
                            <div className="px-8 py-7 border-b border-[#1e1e32] relative overflow-hidden">
                                <div
                                    className="absolute inset-0"
                                    style={{ background: "radial-gradient(ellipse at top left, rgba(124,58,237,0.08) 0%, transparent 60%)" }}
                                />
                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 flex-wrap mb-3">
                                        <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-violet-500/10 border border-violet-500/25 text-violet-400">
                                            Q{current + 1} of {TOTAL}
                                        </span>
                                        <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#131320] border border-[#1e1e32] text-zinc-500">
                                            {q.topic}
                                        </span>
                                        <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${DIFF_STYLES[q.difficulty as Difficulty]}`}>
                                            {q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1)}
                                        </span>
                                        {answers[current] !== undefined && (
                                            <span className="ml-auto flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                                                <CheckCircle2 className="w-3.5 h-3.5" /> Answered
                                            </span>
                                        )}
                                    </div>

                                    <p className="text-lg font-semibold text-white leading-relaxed">{q.question}</p>

                                    {q.code && (
                                        <pre className="mt-3 p-3.5 rounded-xl bg-[#0b0f1a] border border-[#1e1e32]
                      font-mono text-xs text-zinc-300 leading-relaxed overflow-x-auto whitespace-pre">
                                            {q.code}
                                        </pre>
                                    )}
                                </div>
                            </div>

                            {/* Options */}
                            <div className="p-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {q.options.map((opt: string, i: number) => {
                                    const isSelected = answers[current] === i;
                                    return (
                                        <button
                                            key={i}
                                            onClick={() => setAnswer(current, i)}
                                            className={clsx(
                                                "flex items-center gap-4 p-5 rounded-xl border text-left transition-all duration-150",
                                                isSelected
                                                    ? "border-[#00e5a0]/50 bg-[#00e5a0]/[0.07]"
                                                    : "border-[#1e1e32] bg-[#131320] hover:border-[#2a2a42] hover:bg-[#161626]",
                                            )}
                                        >
                                            <div className={clsx(
                                                "w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center text-xs font-black font-mono transition-all",
                                                isSelected ? "bg-[#00e5a0] text-black" : "bg-[#1e1e32] text-zinc-500",
                                            )}>
                                                {String.fromCharCode(65 + i)}
                                            </div>
                                            <span className="text-sm text-zinc-200 leading-snug">{opt}</span>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Footer nav */}
                            <div className="px-5 pb-5 flex items-center justify-between border-t border-[#1e1e32] pt-4">
                                <button
                                    onClick={() => navigateTo(current - 1)}
                                    disabled={current === 0}
                                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#1e1e32]
                    text-sm font-semibold text-zinc-500 hover:text-zinc-300 hover:border-[#2a2a42]
                    disabled:opacity-30 disabled:cursor-not-allowed transition-all bg-[#131320]"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    Previous
                                </button>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={handleSkip}
                                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#1e1e32]
                      text-sm font-semibold text-zinc-500 hover:text-amber-400 hover:border-amber-500/30
                      transition-all bg-[#131320]"
                                    >
                                        <SkipForward className="w-4 h-4" />
                                        Skip
                                    </button>

                                    {current === TOTAL - 1 ? (
                                        <button
                                            onClick={handleFinish}
                                            className="flex items-center gap-1.5 px-5 py-2 rounded-xl
                        bg-gradient-to-r from-violet-600 to-violet-700 text-white font-bold text-sm
                        hover:shadow-lg hover:shadow-violet-500/25 hover:-translate-y-0.5 transition-all duration-200"
                                        >
                                            <Flag className="w-4 h-4" />
                                            Finish MCQ
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => navigateTo(current + 1)}
                                            className="flex items-center gap-1.5 px-5 py-2 rounded-xl
                        bg-gradient-to-r from-[#00e5a0] to-[#00c880] text-black font-bold text-sm
                        hover:shadow-lg hover:shadow-emerald-500/25 hover:-translate-y-0.5 transition-all duration-200"
                                        >
                                            Next
                                            <ChevronRight className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}