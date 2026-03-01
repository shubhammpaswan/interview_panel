import { ChevronRight } from 'lucide-react';
import React from 'react'
import SecurityWrapper from './SecurityWrapper';

type Difficulty = "Easy" | "Medium" | "Hard";
type TestStatus = "pending" | "pass" | "fail";
type Language = "javascript" | "mysql";


const LANGUAGES: Language[] = ["javascript", "mysql"];
const LANG_LABELS: Record<Language, string> = {
    javascript: "JavaScript",
    mysql: "MySQL",
};
const DSAProblemStatement = ({ problem }: { problem: { title: string, difficulty: string, description: string, examples: { input: string, output: string, explanation: string }[], constraints: string[], tags: string[] } }) => {
    const DIFF_STYLES: Record<Difficulty, string> = {
        Easy: "bg-emerald-400/10 text-emerald-400 border-emerald-400/25",
        Medium: "bg-amber-400/10  text-amber-400  border-amber-400/25",
        Hard: "bg-red-400/10   text-red-400   border-red-400/25",
    };
    return (
        <SecurityWrapper>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">

                {/* Title + tags */}
                <div>
                    <h2 className="text-xl font-bold text-white mb-2">{problem.title}</h2>
                    <div className="flex flex-wrap gap-2">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${DIFF_STYLES[problem.difficulty as Difficulty]}`}>
                            {problem.difficulty}
                        </span>
                        {problem.tags.map((t: string) => (
                            <span
                                key={t}
                                className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#131320] border border-[#1e1e32] text-zinc-500"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed">{problem.description}</p>

                {/* Examples */}
                <div>
                    <p className="text-xs font-bold text-white mb-2.5 tracking-wide">Examples</p>
                    {problem.examples.map((ex: { input: string; output: string; explanation: string }, i: number) => (
                        <div
                            key={i}
                            className="mb-3 rounded-xl bg-[#0b0f1a] border border-[#1e1e32] p-3.5 font-mono text-xs space-y-1.5"
                        >
                            <div><span className="text-zinc-600">Input:   </span><span className="text-[#00e5a0]">{ex.input}</span></div>
                            <div><span className="text-zinc-600">Output:  </span><span className="text-[#00e5a0]">{ex.output}</span></div>
                            <div><span className="text-zinc-600">Explain: </span><span className="text-violet-400">{ex.explanation}</span></div>
                        </div>
                    ))}
                </div>

                {/* Constraints */}
                <div>
                    <p className="text-xs font-bold text-white mb-2.5 tracking-wide">Constraints</p>
                    <ul className="space-y-1.5">
                        {problem.constraints.map((c: string, i: number) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-zinc-400">
                                <ChevronRight className="w-3 h-3 text-violet-500 mt-0.5 flex-shrink-0" />
                                {c}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </SecurityWrapper>
    )
}

export default DSAProblemStatement