"use client";

import { useEffect, useRef, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";
import { carData } from "@/data/carData";

interface ScrollCanvasRendererProps {
    scrollProgress: MotionValue<number>;
}

export default function ScrollCanvasRenderer({ scrollProgress }: ScrollCanvasRendererProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const frameIndexRef = useRef(1);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const totalFrames = carData.frameCount;
        const loadedImages: HTMLImageElement[] = [];

        // Initialize array
        for (let i = 0; i < totalFrames; i++) loadedImages[i] = new Image();

        // Load
        for (let i = 1; i <= totalFrames; i++) {
            const img = loadedImages[i - 1]; // 0-based index
            img.src = carData.images.getPath(i);
            img.onload = () => {
                loadedCount++;
                if (loadedCount === totalFrames) {
                    imagesRef.current = loadedImages;
                    setIsLoaded(true);
                    // Initial draw
                    requestAnimationFrame(() => drawFrame(1));
                }
            };
        }
    }, []);

    const drawFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !imagesRef.current.length) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // 0-based index
        const img = imagesRef.current[index - 1];
        if (!img) return;

        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();

        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;

        ctx.scale(dpr, dpr);

        // Clear
        ctx.clearRect(0, 0, rect.width, rect.height);

        // Object fit contain
        // Image scaling logic (object-fit: cover)
        // If canvas is wider than image -> match width (crop height)
        // If canvas is taller than image -> match height (crop width)

        const imgRatio = img.width / img.height;
        const canvasRatio = rect.width / rect.height;

        let drawW, drawH, offX, offY;

        if (canvasRatio > imgRatio) {
            // Screen is wider than image (e.g. 16:9 screen vs 1:1 image)
            // To COVER: Match Width
            drawW = rect.width;
            drawH = img.height * (rect.width / img.width);
            offX = 0;
            offY = (rect.height - drawH) / 2;
        } else {
            // Screen is taller than image (e.g. mobile vs 1:1 image)
            // To COVER: Match Height
            drawH = rect.height;
            drawW = img.width * (rect.height / img.height);
            offX = (rect.width - drawW) / 2;
            offY = 0;
        }

        ctx.drawImage(img, offX, offY, drawW, drawH);
    };

    useMotionValueEvent(scrollProgress, "change", (latest) => {
        if (!isLoaded) return;

        const count = carData.frameCount;
        const index = Math.min(
            Math.max(1, Math.round(latest * (count - 1)) + 1),
            count
        );

        if (index !== frameIndexRef.current) {
            frameIndexRef.current = index;
            requestAnimationFrame(() => drawFrame(index));
        }
    });

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            if (isLoaded) drawFrame(frameIndexRef.current);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isLoaded]);

    return (
        <div className="fixed inset-0 w-full h-full z-0 flex items-center justify-center bg-[--pagani-black]">
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center z-50 bg-[--pagani-black]">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 border-2 border-[--pagani-gold] border-t-transparent rounded-full animate-spin"></div>
                        <p className="font-rajdhani text-[--pagani-gold] tracking-widest text-sm uppercase">Loading Assets...</p>
                    </div>
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="w-full h-full object-contain"
                style={{ width: "100%", height: "100%" }}
            />
        </div>
    );
}
