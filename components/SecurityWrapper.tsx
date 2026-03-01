"use client";

import { useEffect, useRef } from "react";

export default function SecurityWrapper({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const prevent = (e: Event) => e.preventDefault();

        el.addEventListener("copy", prevent);
        el.addEventListener("cut", prevent);
        el.addEventListener("paste", prevent);
        el.addEventListener("contextmenu", prevent);

        const handleKeyDown = (e: KeyboardEvent) => {
            const tag = (e.target as HTMLElement).tagName.toLowerCase();
            if (tag === "input" || tag === "textarea") return;

            if (
                (e.ctrlKey || e.metaKey) &&
                ["c", "x", "v", "a", "u", "s"].includes(e.key.toLowerCase())
            ) {
                e.preventDefault();
            }
        };

        el.addEventListener("keydown", handleKeyDown);

        return () => {
            el.removeEventListener("copy", prevent);
            el.removeEventListener("cut", prevent);
            el.removeEventListener("paste", prevent);
            el.removeEventListener("contextmenu", prevent);
            el.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <div
            ref={ref}
            style={{
                WebkitUserSelect: "none",
                MozUserSelect: "none",
                userSelect: "none",
            }}
            onDragStart={(e) => e.preventDefault()}
        >
            {children}
        </div>
    );
}