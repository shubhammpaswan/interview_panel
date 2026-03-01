"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { Play, Send, ChevronRight, Circle, CheckCircle2, XCircle } from "lucide-react";

import TopNav from "@/components/TopNav";
import { DSA_PROBLEMS } from "@/data";
import { useTimer } from "@/useTimer";
import DSAProblemStatement from "@/components/DSAProblemStatement";

// ─── Types ────────────────────────────────────────────────────────────────────

type Difficulty = "Easy" | "Medium" | "Hard";
type TestStatus = "pending" | "pass" | "fail";
type Language = "javascript" | "mysql";

// ─── Constants ────────────────────────────────────────────────────────────────

const LANGUAGES: Language[] = ["javascript", "mysql"];

const LANG_LABELS: Record<Language, string> = {
    javascript: "JavaScript",
    mysql: "MySQL",
};

const DIFF_STYLES: Record<Difficulty, string> = {
    Easy: "bg-emerald-400/10 text-emerald-400 border-emerald-400/25",
    Medium: "bg-amber-400/10  text-amber-400  border-amber-400/25",
    Hard: "bg-red-400/10   text-red-400   border-red-400/25",
};

const TOTAL_PROBLEMS = DSA_PROBLEMS.length;

// ─── Page ─────────────────────────────────────────────────────────────────────

const DSAPage = () => {
    const router = useRouter();

    // ── Local state — no store ──
    const [currentProblem, setCurrentProblem] = useState(0);
    const [lang, setLang] = useState<Language>("javascript");
    const [dsaSubmitted, setDsaSubmitted] = useState<boolean[]>(
        Array(TOTAL_PROBLEMS).fill(false),
    );
    const [testStatuses, setTestStatuses] = useState<TestStatus[][]>(
        DSA_PROBLEMS.map((p) => p.testCases.map(() => "pending" as TestStatus)),
    );
    const [activeTestTab, setActiveTestTab] = useState<"cases" | "output">("cases");

    // ── Timer ──
    const handleExpire = useCallback(() => router.push("/results"), [router]);
    const { formatted } = useTimer(1800, handleExpire);

    // ── Derived ──
    const problem = DSA_PROBLEMS[currentProblem];
    const code = problem.starterCode[lang] ?? problem.starterCode["javascript"] ?? "";
    const codeLines = code.split("\n");
    const currentStatuses = testStatuses[currentProblem];
    const passCount = currentStatuses.filter((s) => s === "pass").length;

    // ── Handlers ──
    const switchProblem = (i: number) => {
        setCurrentProblem(i);
        setLang("javascript");
    };

    const handleRun = () => {
        const newStatuses: TestStatus[] = problem.testCases.map(
            () => (Math.random() > 0.4 ? "pass" : "fail"),
        );
        setTestStatuses((prev) => {
            const updated = [...prev];
            updated[currentProblem] = newStatuses;
            return updated;
        });
        setActiveTestTab("cases");
    };

    const handleSubmit = () => {
        setDsaSubmitted((prev) => {
            const updated = [...prev];
            updated[currentProblem] = true;
            return updated;
        });

        // Move to next unsolved problem or go to results
        const nextUnsolved = DSA_PROBLEMS.findIndex(
            (_, i) => i !== currentProblem && !dsaSubmitted[i],
        );
        if (nextUnsolved !== -1) {
            switchProblem(nextUnsolved);
        } else {
            router.push("/results");
        }
    };

    // ─── Render ───────────────────────────────────────────────────────────────

    return (
        <div className="grain min-h-screen flex flex-col bg-[#04040a]">
            <div className="glow-blob-1" />
            <div className="glow-blob-2" />

            <TopNav
                timer={formatted}
                badge="DSA Round"
                badgeVariant="violet"
                rightSlot={
                    <div className="flex gap-2">
                        {DSA_PROBLEMS.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => switchProblem(i)}
                                className={clsx(
                                    "text-xs font-bold px-3 py-1.5 rounded-lg border transition-all",
                                    currentProblem === i
                                        ? "bg-violet-600 border-violet-500 text-white"
                                        : dsaSubmitted[i]
                                            ? "bg-emerald-400/10 border-emerald-400/30 text-emerald-400"
                                            : "bg-[#131320] border-[#1e1e32] text-zinc-500 hover:text-zinc-300",
                                )}
                            >
                                {dsaSubmitted[i] ? "✓ " : ""}P{i + 1}
                            </button>
                        ))}
                    </div>
                }
            />

            {/* Progress bar */}
            <div className="h-0.5 bg-[#1e1e32] relative z-10">
                <div
                    className="h-full bg-gradient-to-r from-violet-600 to-violet-400 transition-all duration-500"
                    style={{
                        width: `${(dsaSubmitted.filter(Boolean).length / TOTAL_PROBLEMS) * 100}%`,
                    }}
                />
            </div>

            <div className="flex flex-1 relative z-10" style={{ height: "calc(100vh - 61px)" }}>

                {/* ── Left: Problem panel ──────────────────────────────────────── */}
                <div className="w-[45%] flex-shrink-0 border-r border-[#1e1e32] flex flex-col overflow-hidden">

                    {/* Problem tabs */}
                    <div className="flex border-b border-[#1e1e32] bg-[#0c0c15]">
                        {DSA_PROBLEMS.map((p, i) => (
                            <button
                                key={i}
                                onClick={() => switchProblem(i)}
                                className={clsx(
                                    "px-4 py-3 text-sm font-semibold border-b-2 transition-all",
                                    currentProblem === i
                                        ? "border-[#00e5a0] text-white"
                                        : "border-transparent text-zinc-500 hover:text-zinc-300",
                                )}
                            >
                                {i + 1}. {p.title}
                            </button>
                        ))}
                    </div>

                    {/* Problem body */}
                    <DSAProblemStatement problem={DSA_PROBLEMS[currentProblem]} />

                </div>

                {/* ── Right: Editor panel ──────────────────────────────────────── */}
                <div className="flex-1 flex flex-col bg-[#0b0f1a] overflow-hidden">

                    {/* Toolbar */}
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1e1e32] bg-[#0c0c15]">
                        <div className="flex items-center gap-3">
                            {/* macOS window dots */}
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                            </div>

                            {/* Language selector — only JS & MySQL */}
                            <select
                                value={lang}
                                onChange={(e) => setLang(e.target.value as Language)}
                                className="bg-[#131320] border border-[#1e1e32] text-zinc-300 text-xs font-mono
                  rounded-lg px-3 py-1.5 outline-none cursor-pointer"
                            >
                                {LANGUAGES.map((l) => (
                                    <option key={l} value={l}>{LANG_LABELS[l]}</option>
                                ))}
                            </select>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={handleRun}
                                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg
                  bg-[#00e5a0] text-black text-xs font-bold
                  hover:shadow-md hover:shadow-emerald-500/20 transition-all"
                            >
                                <Play className="w-3 h-3" />
                                Run
                            </button>
                            <button
                                onClick={handleSubmit}
                                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg
                  bg-violet-600 text-white text-xs font-bold
                  hover:shadow-md hover:shadow-violet-500/20 transition-all"
                            >
                                <Send className="w-3 h-3" />
                                Submit
                            </button>
                        </div>
                    </div>

                    {/* Code viewer */}
                    <div className="flex-1 overflow-auto p-4">
                        <div className="font-mono text-xs leading-relaxed">
                            {codeLines.map((line, i) => (
                                <div key={i} className="flex group">
                                    <span className="w-10 text-right text-zinc-700 select-none mr-4 flex-shrink-0 group-hover:text-zinc-500 transition-colors">
                                        {i + 1}
                                    </span>
                                    <span className="text-zinc-200 whitespace-pre">{line}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Test panel */}
                    <div className="border-t border-[#1e1e32] bg-[#0c0c15] h-[180px] flex flex-col flex-shrink-0">
                        <div className="flex border-b border-[#1e1e32] px-4">
                            {(["cases", "output"] as const).map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTestTab(tab)}
                                    className={clsx(
                                        "py-2.5 px-3 text-xs font-semibold border-b-2 transition-all capitalize",
                                        activeTestTab === tab
                                            ? "border-[#00e5a0] text-white"
                                            : "border-transparent text-zinc-500 hover:text-zinc-300",
                                    )}
                                >
                                    {tab === "cases" ? "Test Cases" : "Output"}
                                </button>
                            ))}

                            {/* Pass/fail summary — only shown after Run */}
                            {currentStatuses.some((s) => s !== "pending") && (
                                <span
                                    className={clsx(
                                        "ml-auto self-center text-xs font-bold px-2.5 py-1 rounded-full",
                                        passCount === problem.testCases.length
                                            ? "text-emerald-400 bg-emerald-400/10"
                                            : "text-amber-400 bg-amber-400/10",
                                    )}
                                >
                                    {passCount}/{problem.testCases.length} passed
                                </span>
                            )}
                        </div>

                        <div className="flex-1 overflow-y-auto p-3 space-y-2">
                            {problem.testCases.map((tc: { input: string; expected: string }, i: number) => {
                                const status = currentStatuses[i];
                                return (
                                    <div key={i} className="flex items-center gap-3 font-mono text-xs">
                                        {status === "pending" && <Circle className="w-3.5 h-3.5 text-zinc-600  flex-shrink-0" />}
                                        {status === "pass" && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />}
                                        {status === "fail" && <XCircle className="w-3.5 h-3.5 text-red-400    flex-shrink-0" />}

                                        <span
                                            className={clsx(
                                                "px-2 py-0.5 rounded text-xs font-bold",
                                                status === "pass" && "bg-emerald-400/10 text-emerald-400",
                                                status === "fail" && "bg-red-400/10    text-red-400",
                                                status === "pending" && "bg-[#1e1e32]     text-zinc-500",
                                            )}
                                        >
                                            {status === "pending" ? "Pending" : status === "pass" ? "Passed" : "Failed"}
                                        </span>

                                        <span className="text-zinc-600">
                                            <span className="text-zinc-700">Input: </span>{tc.input}
                                            <span className="text-zinc-700 ml-3">Expected: </span>{tc.expected}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default DSAPage;