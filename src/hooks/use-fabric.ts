'use client';

import { useEffect, useRef, useState } from 'react';
import * as fabric from 'fabric'; // Change to named imports if checking v6 specific

export const useFabric = (containerRef: React.RefObject<HTMLDivElement | null>) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [fabricCanvas, setFabricCanvas] = useState<fabric.Canvas | null>(null);

    useEffect(() => {
        if (!containerRef.current || !canvasRef.current) return;

        // Dispose of existing canvas if any
        if (fabricCanvas) {
            fabricCanvas.dispose();
        }

        // Initialize Fabric Canvas
        // Using ResizeObserver to size the canvas to the container
        const { clientWidth, clientHeight } = containerRef.current;

        const canvas = new fabric.Canvas(canvasRef.current, {
            width: clientWidth,
            height: clientHeight,
            backgroundColor: 'transparent', // Transparent to see product below
            selection: true,
            preserveObjectStacking: true,
        });

        setFabricCanvas(canvas);

        // Resize Logic
        const resizeObserver = new ResizeObserver((entries) => {
            for (const entry of entries) {
                const { width, height } = entry.contentRect;
                canvas.setDimensions({ width, height });
                canvas.renderAll();
            }
        });

        resizeObserver.observe(containerRef.current);

        return () => {
            resizeObserver.disconnect();
            canvas.dispose();
        };
    }, [containerRef]); // Re-run if container ref changes (should be stable)

    return { canvasRef, fabricCanvas };
};
