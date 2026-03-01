"use client";
import { Zap } from "lucide-react";

interface TopNavProps {
    timer: string;
    badge: string;
    badgeVariant: "emerald" | "violet";
    rightSlot?: React.ReactNode;
}

export default function TopNav({ timer, badge, badgeVariant, rightSlot }: TopNavProps) {
    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between px-5 py-3
      bg-[#04040a]/90 backdrop-blur-xl border-b border-[#1e1e32]">
            <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-600 to-emerald-400 flex items-center justify-center">
                    <Zap className="w-3 h-3 text-white" />
                </div>
                <span className="text-sm font-bold text-zinc-300">CodeScreen</span>
            </div>

            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/25 rounded-full px-4 py-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                <span className="font-mono text-sm font-semibold text-red-400">{timer}</span>
            </div>

            <div className="flex items-center gap-3">
                <span className={`text-xs font-bold tracking-wide px-3 py-1.5 rounded-full border ${badgeVariant === "emerald"
                        ? "bg-emerald-400/10 border-emerald-400/25 text-emerald-400"
                        : "bg-violet-400/10 border-violet-400/25 text-violet-400"
                    }`}>
                    {badge}
                </span>
                {rightSlot}
            </div>
        </nav>
    );
}
