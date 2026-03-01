"use client";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Zap, CheckCircle2 } from "lucide-react";
import clsx from "clsx";
import { useState } from "react";

const ROLES = [
    { id: "Frontend Developer", icon: "🎨", desc: "React, Vue, CSS, UI/UX" },
    { id: "Backend Developer", icon: "⚙️", desc: "Node.js, Java, Python, APIs" },
    { id: "Full Stack", icon: "🔥", desc: "End-to-end development" },
    { id: "Data Scientist", icon: "📊", desc: "ML, Python, Analytics" },
    { id: "DevOps Engineer", icon: "🚀", desc: "Docker, K8s, CI/CD" },
    { id: "Mobile Developer", icon: "📱", desc: "React Native, Flutter" },
];

const EXPERIENCES = [
    { id: "Fresher", years: "0", label: "Fresher" },
    { id: "1-2 years", years: "1–2", label: "Junior" },
    { id: "3-5 years", years: "3–5", label: "Mid Level" },
    { id: "6+ years", years: "6+", label: "Senior" },
];

const TECHS = [
    "JavaScript", "TypeScript", "Python", "Java", "C++", "Go",
    "React", "Next.js", "Node.js", "SQL", "MongoDB", "Docker",
    "AWS", "GraphQL", "Redis", "Kubernetes",
];

interface ProfileInfo {
    role: string;
    experience: string;
    techs: string[];
}

export default function ProfilePage() {
    const router = useRouter();
    const [info, setInfo] = useState<ProfileInfo>({
        role: "",
        experience: "",
        techs: [],
    });

    const handleNext = () => {
        if (!info.role) { alert("Please select your role!"); return; }
        if (!info.experience) { alert("Please select your experience!"); return; }
        router.push("/instructions");
    };

    const toggleTech = (tech: string) => {
        setInfo((prev) => ({
            ...prev,
            techs: prev.techs.includes(tech)
                ? prev.techs.filter((t) => t !== tech)
                : [...prev.techs, tech],
        }));
    };

    return (
        <div className="grain min-h-screen flex items-center justify-center px-4 py-10 relative">
            <div className="glow-blob-1" />
            <div className="glow-blob-2" />

            <div className="relative z-10 w-full max-w-[820px] animate-fade-up">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-[#00e5a0]/40 to-transparent" />
                <div className="rounded-2xl border border-[#1e1e32] bg-[#0c0c15] overflow-hidden shadow-2xl shadow-black/60">

                    {/* Header */}
                    <div className="px-8 py-6 border-b border-[#1e1e32] flex items-center justify-between">
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-emerald-400 flex items-center justify-center">
                                    <Zap className="w-3.5 h-3.5 text-white" />
                                </div>
                                <span className="text-sm font-bold text-zinc-300">CodeScreen</span>
                            </div>
                            <h1 className="text-2xl font-bold text-white">Choose your Profile</h1>
                            <p className="text-sm text-zinc-500 mt-1">Questions will be tailored to your role and experience</p>
                        </div>
                        <button
                            onClick={() => router.push("/info")}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#1e1e32]
                text-sm font-semibold text-zinc-400 hover:text-white hover:border-[#2a2a42]
                transition-all duration-200 bg-[#131320]"
                        >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            Back
                        </button>
                    </div>

                    <div className="px-8 py-6 space-y-7">

                        {/* Roles */}
                        <div>
                            <p className="text-xs font-bold tracking-[2.5px] uppercase text-zinc-600 mb-3">
                                Select Your Role
                            </p>
                            <div className="grid grid-cols-3 gap-3">
                                {ROLES.map((r) => (
                                    <button
                                        key={r.id}
                                        onClick={() => setInfo({ ...info, role: r.id })}
                                        className={clsx(
                                            "relative flex flex-col gap-2 p-4 rounded-xl border text-left transition-all duration-200",
                                            info.role === r.id
                                                ? "border-[#00e5a0]/60 bg-[#00e5a0]/[0.07]"
                                                : "border-[#1e1e32] bg-[#131320] hover:border-[#2a2a42] hover:bg-[#161626]"
                                        )}
                                    >
                                        {info.role === r.id && (
                                            <CheckCircle2 className="absolute top-3 right-3 w-4 h-4 text-[#00e5a0]" />
                                        )}
                                        <span className="text-2xl">{r.icon}</span>
                                        <div>
                                            <p className="text-sm font-bold text-white">{r.id}</p>
                                            <p className="text-xs text-zinc-500 mt-0.5">{r.desc}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Experience */}
                        <div>
                            <p className="text-xs font-bold tracking-[2.5px] uppercase text-zinc-600 mb-3">
                                Years of Experience
                            </p>
                            <div className="grid grid-cols-4 gap-3">
                                {EXPERIENCES.map((e) => (
                                    <button
                                        key={e.id}
                                        onClick={() => setInfo({ ...info, experience: e.id })}
                                        className={clsx(
                                            "flex flex-col items-center py-4 rounded-xl border transition-all duration-200",
                                            info.experience === e.id
                                                ? "border-[#00e5a0]/60 bg-[#00e5a0]/[0.07]"
                                                : "border-[#1e1e32] bg-[#131320] hover:border-[#2a2a42]"
                                        )}
                                    >
                                        <span className={clsx(
                                            "text-2xl font-black",
                                            info.experience === e.id ? "text-[#00e5a0]" : "text-zinc-300"
                                        )}>
                                            {e.years}
                                        </span>
                                        <span className="text-xs text-zinc-500 mt-1">{e.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Tech Stack */}
                        <div>
                            <p className="text-xs font-bold tracking-[2.5px] uppercase text-zinc-600 mb-3">
                                Tech Stack <span className="text-zinc-700 normal-case tracking-normal font-normal">(select all that apply)</span>
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {TECHS.map((t) => (
                                    <button
                                        key={t}
                                        onClick={() => toggleTech(t)}
                                        className={clsx(
                                            "px-3.5 py-1.5 rounded-full border text-sm font-semibold transition-all duration-200",
                                            info.techs.includes(t)
                                                ? "border-violet-500/60 bg-violet-500/10 text-violet-300"
                                                : "border-[#1e1e32] bg-[#131320] text-zinc-500 hover:border-[#2a2a42] hover:text-zinc-300"
                                        )}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="px-8 pb-8 flex items-center justify-between border-t border-[#1e1e32] pt-5">
                        <p className="text-xs text-zinc-600">* Questions are dynamically tailored to your profile</p>
                        <button
                            onClick={handleNext}
                            className="group flex items-center gap-2 px-6 py-3 rounded-xl
                bg-gradient-to-r from-[#00e5a0] to-[#00c880] text-black font-bold text-sm
                transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/25
                hover:-translate-y-0.5 active:translate-y-0"
                        >
                            Continue
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}