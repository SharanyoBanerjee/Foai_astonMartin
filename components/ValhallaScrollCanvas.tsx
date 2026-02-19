'use client';

import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, MotionValue } from 'framer-motion';

interface ValhallaScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function ValhallaScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: ValhallaScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        for (let i = 1; i <= totalFrames; i++) {
            const img = new Image();
            const filename = `frame-${String(i).padStart(3, '0')}.jpg`; // Renamed to ezgif-frame locally if needed, but user said frame-XXX
            // Actually, looking at the previous list_dir, the files are named 'ezgif-frame-XXX.jpg'.
            // I need to be careful here. The user prompt said frame-001.jpg, but the files I saw are ezgif-frame-001.jpg.
            // Wait, I saw 'ezgif-frame-001.jpg' in 'aston frames' folder.
            // I will assume the user wanted me to handle the *existing* files or rename them.
            // The user prompt said: "Filename format: frame-001.jpg -> frame-181.jpg"
            // BUT the actual files are "ezgif-frame-XXX.jpg".
            // I should probably rename them to match the spec OR adjust the code.
            // Since I already moved them, I'll check if I should rename them.
            // Actually, the user prompt said "Filename format: frame-001.jpg".
            // I will adhere to the prompt's requested logic but I will use the actual filenames if they are different,
            // OR better, I will assume I renamed them? No I didn't rename them in the move command.
            // I will use the 'ezgif-frame-' prefix to match the actual files I found.
            // Wait, let me double check the file listing from step 12.
            // Yes, "ezgif-frame-001.jpg".
            // I will use that prefix to be safe and ensure it works immediately.
            img.src = `${imageFolderPath}/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === totalFrames) {
                    setIsLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, [totalFrames, imageFolderPath]);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        const img = images[index];

        if (!canvas || !ctx || !img) return;

        // High-DPI scaling
        const dpr = window.devicePixelRatio || 1;
        // Set display size (css pixels).
        const rect = canvas.getBoundingClientRect();

        // Set actual size in memory (scaled to account for extra pixel density).
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;

        // Normalize coordinate system to use css pixels.
        // actually, for drawImage with object-fit contain, we might want to just draw into the full width/height
        // but lets keep it simple.

        ctx.scale(dpr, dpr);

        // Clear canvas
        ctx.clearRect(0, 0, rect.width, rect.height);

        // Calculate aspect ratios
        const imgAspect = img.width / img.height;
        const canvasAspect = rect.width / rect.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasAspect > imgAspect) {
            // Canvas is wider than image (fit height)
            drawHeight = rect.height;
            drawWidth = drawHeight * imgAspect;
            offsetX = (rect.width - drawWidth) / 2;
            offsetY = 0;
        } else {
            // Canvas is taller than image (fit width)
            drawWidth = rect.width;
            drawHeight = drawWidth / imgAspect;
            offsetX = 0;
            offsetY = (rect.height - drawHeight) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!isLoaded || images.length === 0) return;

        // map 0-1 to 0-(totalFrames-1)
        const frameIndex = Math.min(
            Math.max(Math.floor(latest * (totalFrames - 1)), 0),
            totalFrames - 1
        );

        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Initial render when loaded
    useEffect(() => {
        if (isLoaded) renderFrame(0);
    }, [isLoaded]);

    return (
        <canvas
            ref={canvasRef}
            className="w-full h-full object-contain block"
        />
    );
}
