'use client';

import { useState } from 'react';
import * as fabric from 'fabric';
import { ToolsSidebar } from '@/components/customizer/ToolsSidebar';
import { CanvasArea } from '@/components/customizer/CanvasArea';
import { PropertiesSidebar } from '@/components/customizer/PropertiesSidebar';
import { PRODUCT_TYPES, BASE_COLORS } from '@/lib/constants';

export default function Home() {
  const [currentTab, setCurrentTab] = useState('product');
  const [activeProduct, setActiveProduct] = useState(PRODUCT_TYPES[0].id);
  const [activeColor, setActiveColor] = useState(BASE_COLORS[0].value);
  const [fabricCanvas, setFabricCanvas] = useState<fabric.Canvas | null>(null);

  // Tools Handlers
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && fabricCanvas) {
      const reader = new FileReader();
      reader.onload = (f) => {
        const data = f.target?.result as string;
        fabric.Image.fromURL(data).then((img) => {
             // For v6+ it's a promise, for v5 it's callback. 
             // package.json said ^7.1.0 so it's likely Promise based or similar to modern fabric.
             // If v7, fromURL returns Promise<Image>.
             // Let's assume standard Promise usage.
             // img.scaleToWidth(150);
             // fabricCanvas.add(img);
             // fabricCanvas.centerObject(img);
             // fabricCanvas.setActiveObject(img);
             
             // Scale down if too big
             const canvasWidth = fabricCanvas.width || 300;
             if (img.width && img.width > canvasWidth / 2) {
                img.scaleToWidth(canvasWidth / 2);
             }
             fabricCanvas.add(img);
             fabricCanvas.centerObject(img);
             fabricCanvas.setActiveObject(img);
             fabricCanvas.requestRenderAll();
        }).catch(err => {
            console.error("Error loading image", err);
            // Fallback for older signatures if needed, but in v6/7 promise is standard.
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const addText = () => {
    if (fabricCanvas) {
      const text = new fabric.IText('HYPE', {
        left: 50,
        top: 50,
        fontFamily: 'sans-serif',
        fill: '#000000',
        fontSize: 40,
        fontWeight: 'bold',
      });
      fabricCanvas.add(text);
      fabricCanvas.centerObject(text);
      fabricCanvas.setActiveObject(text);
      fabricCanvas.requestRenderAll();
    }
  };

  return (
    <main className="flex h-screen bg-black overflow-hidden font-sans">
      <ToolsSidebar 
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        activeProduct={activeProduct}
        setActiveProduct={setActiveProduct}
        activeColor={activeColor}
        setActiveColor={setActiveColor}
        handleUpload={handleUpload}
        addText={addText}
      />
      <CanvasArea 
        activeProduct={activeProduct}
        activeColor={activeColor}
        setFabricCanvas={setFabricCanvas}
      />
      <PropertiesSidebar 
        canvas={fabricCanvas}
      />
    </main>
  );
}
