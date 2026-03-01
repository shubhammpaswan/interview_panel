"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTabVisibility } from "./useTabVisibility";

export default function ProtectedClientWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [cameraGranted, setCameraGranted] = useState(false);
    const [checking, setChecking] = useState(true);

    // 👇 Tab visibility detection
    useTabVisibility((isHidden: boolean) => {
        if (isHidden) {
            router.replace("/tab-switch-detected");
        }
    });

    useEffect(() => {
        const requestCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: true,
                });

                setCameraGranted(true);
                setChecking(false);

                stream.getVideoTracks()[0].addEventListener("ended", () => {
                    router.replace("/camera-required");
                });
            } catch {
                router.replace("/camera-required");
            }
        };

        requestCamera();
    }, [router]);

    if (checking) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p>Requesting camera access...</p>
            </div>
        );
    }

    if (!cameraGranted) {
        return null;
    }

    return <>{children}</>;
}