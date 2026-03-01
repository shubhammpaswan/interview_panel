"use client";

import { useEffect } from "react";

export function useTabVisibility(
    onTabChange?: (isHidden: boolean) => void
) {
    useEffect(() => {
        const handleVisibilityChange = () => {
            const isHidden = document.visibilityState === "hidden";
            onTabChange?.(isHidden);
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);

        return () => {
            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange
            );
        };
    }, [onTabChange]);
}