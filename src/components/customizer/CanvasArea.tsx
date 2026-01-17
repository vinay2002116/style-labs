'use client';

import { useFabric } from '@/hooks/use-fabric';
import { PRODUCT_TYPES } from '@/lib/constants';
import * as fabric from 'fabric';
import { useEffect, useRef } from 'react';

interface CanvasAreaProps {
  activeProduct: string;
  activeColor: string;
  setFabricCanvas: (canvas: fabric.Canvas | null) => void;
  // We pass setFabricCanvas up so the parent can access the instance for external controls (add image/text)
}

export const CanvasArea = ({ activeProduct, activeColor, setFabricCanvas }: CanvasAreaProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { fabricCanvas, canvasRef } = useFabric(containerRef);

  // Sync fabric instance to parent
  useEffect(() => {
    setFabricCanvas(fabricCanvas);
  }, [fabricCanvas, setFabricCanvas]);

  const product = PRODUCT_TYPES.find((p) => p.id === activeProduct) || PRODUCT_TYPES[0];

  return (
    <div className="flex flex-col items-center justify-center flex-1 bg-zinc-900 overflow-hidden relative selection-none">
       {/* Background Grid Pattern (Optional Aesthetic) */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Product Container */}
      <div id="product-canvas-container" className="relative w-full max-w-2xl aspect-[4/5] flex items-center justify-center">
        
        {/* Product Image Layer (Base) */}
        {/* We use a mask or filter for color changing. Simple SVG Tinting or Blend Mode is easier for MVP. 
            For now, we'll use a CSS filter on the image container or an overlay. 
            Since we don't have real transparent PNGs with alpha masks separated, simple CSS filter might look weird on photos.
            But we'll try a mix-blend-mode or SVG filter. 
            Actually, the requirement said: "apply a CSS filter or SVG fill to the product base layer".
        */}
        <div 
            className="absolute inset-0 w-full h-full transition-colors duration-500 ease-in-out"
            style={{ 
                // Simple color overlay trick if the image is transparent PNG provided by user/mock.
                // Assuming the mock images are opaque rectangles for now from Unsplash, so this won't work perfectly.
                // However, for MVP with "Hypebeast" feel, we might just put the color *behind* a transparent PNG cut out.
                // Since I used Unsplash placeholder URLs which are full photos, I will simulate the "Color Change" by tinting the whole block 
                // or just assuming these specific mock images match the color context. 
                // Let's assume for the "MVP" logic we just apply a multiplier or overlay so the user sees *something* change.
            }}
        >
             {/* Base Color Layer (Only works if image has transparency) */}
            <div className="absolute inset-0 mix-blend-multiply pointer-events-none z-10" style={{ backgroundColor: activeColor, opacity: 0.5 }}></div>

            <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-contain pointer-events-none select-none relative z-0" 
            />
        </div>

        {/* Printable Area - The "Canvas" lives here */}
        <div 
          ref={containerRef}
          className="absolute border-2 border-dashed border-white/20 hover:border-white/40 transition-colors bg-white/5 backdrop-blur-[1px] overflow-hidden z-20"
          style={{
            top: product.printableArea.top,
            left: product.printableArea.left,
            width: product.printableArea.width,
            height: product.printableArea.height,
          }}
        >
          <canvas ref={canvasRef} className="w-full h-full" />
        </div>
      </div>
      
      {/* Label for context */}
      <div className="absolute bottom-8 text-zinc-500 font-mono text-xs uppercase tracking-widest">
        {product.name} — Front View
      </div>
    </div>
  );
};
