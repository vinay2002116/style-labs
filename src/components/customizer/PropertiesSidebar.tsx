'use client';

import * as fabric from 'fabric';
import { Settings, Trash2, Layers, DollarSign, Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toPng } from 'html-to-image';

interface PropertiesSidebarProps {
  canvas: fabric.Canvas | null;
}

export const PropertiesSidebar = ({ canvas }: PropertiesSidebarProps) => {
  const [selectedObject, setSelectedObject] = useState<fabric.Object | null>(null);
  
  // Properties State
  const [opacity, setOpacity] = useState(1);
  const [angle, setAngle] = useState(0);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!canvas) return;

    const handleSelection = (e: any) => { // fabric types might vary on event
      const obj = e.selected?.[0];
      if (obj) {
        setSelectedObject(obj);
        setOpacity(obj.opacity || 1);
        setAngle(obj.angle || 0);
        setScale(obj.scaleX || 1);
      } else {
        setSelectedObject(null);
      }
    };

    const handleDeselection = () => {
      setSelectedObject(null);
    };

    const handleModification = () => {
       const obj = canvas.getActiveObject();
       if (obj) {
         setAngle(obj.angle || 0);
         setScale(obj.scaleX || 1);
       }
    };

    canvas.on('selection:created', handleSelection);
    canvas.on('selection:updated', handleSelection);
    canvas.on('selection:cleared', handleDeselection);
    canvas.on('object:modified', handleModification);

    return () => {
      canvas.off('selection:created', handleSelection);
      canvas.off('selection:updated', handleSelection);
      canvas.off('selection:cleared', handleDeselection);
      canvas.off('object:modified', handleModification);
    };
  }, [canvas]);

  const updateProperty = (key: keyof fabric.Object, value: any) => {
    if (!canvas || !selectedObject) return;
    selectedObject.set(key, value);
    if (key === 'scaleX') selectedObject.set('scaleY', value);
    canvas.renderAll();
    
    // Update local state
    if (key === 'opacity') setOpacity(value);
    if (key === 'angle') setAngle(value);
    if (key === 'scaleX') setScale(value);
  };

  const deleteObject = () => {
    if (!canvas || !selectedObject) return;
    canvas.remove(selectedObject);
    canvas.discardActiveObject();
    canvas.renderAll();
    setSelectedObject(null);
  };

  const handleDownload = async () => {
    if (!canvas) return;
    
    // Deselect any active object to remove handles/borders
    canvas.discardActiveObject();
    canvas.renderAll();

    const element = document.getElementById('product-canvas-container');
    if (!element) return;
    
    try {
        const dataURL = await toPng(element, {
            cacheBust: true, 
            pixelRatio: 2 // High Resolution
        });

        const link = document.createElement('a');
        link.download = 'style-labs-mockup.png';
        link.href = dataURL;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (error) {
        console.error("Download failed:", error);
    }
  };

  if (!selectedObject) {
    return (
        <div className="w-80 h-full bg-zinc-950 border-l border-white/5 text-white flex flex-col shadow-2xl z-40">
            <div className="p-6 pb-4">
                <div className="flex items-center gap-2 mb-2 text-zinc-500">
                    <Settings className="w-5 h-5" />
                    <span className="font-bold uppercase tracking-wider text-xs font-mono">Properties</span>
                </div>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center text-zinc-700 space-y-4 overflow-y-auto">
                <div className="p-4 rounded-full bg-white/5 border border-white/5">
                    <Layers className="w-8 h-8 opacity-50" />
                </div>
                <p className="text-sm font-medium">Select an object to edit</p>
            </div>
            
            <div className="p-6 border-t border-white/10 bg-zinc-950/50 backdrop-blur-sm mt-auto">
                 <button 
                    onClick={handleDownload}
                    className="w-full py-3 mb-6 bg-white text-black font-bold uppercase tracking-wider rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
                >
                    <Download className="w-4 h-4" />
                    Download Design
                </button>

                <div className="flex justify-between items-center text-xl font-bold font-mono">
                    <span className="text-zinc-400 text-sm uppercase tracking-wider">Total</span>
                    <span className="text-white">$45.00</span>
                </div>
            </div>
        </div>
    );
  }

  return (
    <div className="w-80 h-full bg-zinc-950 border-l border-white/5 text-white flex flex-col shadow-2xl z-40">
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-white">
                <Settings className="w-5 h-5 text-zinc-400" />
                <span className="font-bold uppercase tracking-wider text-xs font-mono">Edit Layer</span>
            </div>
            <button 
                onClick={deleteObject}
                className="text-red-500 hover:text-red-400 p-2 hover:bg-red-500/10 rounded-lg transition-all duration-300"
            >
                <Trash2 className="w-4 h-4" />
            </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-8">
        {/* Opacity Control */}
        <div className="space-y-4">
            <div className="flex justify-between text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                <span>Opacity</span>
                <span className="text-white font-mono">{Math.round(opacity * 100)}%</span>
            </div>
            <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.01"
                value={opacity}
                onChange={(e) => updateProperty('opacity', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-900 rounded-full appearance-none cursor-pointer accent-white hover:accent-zinc-300 transition-all"
            />
        </div>

         {/* Rotation Control */}
         <div className="space-y-4">
            <div className="flex justify-between text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                <span>Rotation</span>
                <span className="text-white font-mono">{Math.round(angle)}°</span>
            </div>
            <input 
                type="range" 
                min="0" 
                max="360" 
                step="1"
                value={angle}
                onChange={(e) => updateProperty('angle', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-900 rounded-full appearance-none cursor-pointer accent-white hover:accent-zinc-300 transition-all"
            />
        </div>

         {/* Scale Control */}
         <div className="space-y-4">
            <div className="flex justify-between text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                <span>Scale</span>
                <span className="text-white font-mono">{scale.toFixed(2)}x</span>
            </div>
            <input 
                type="range" 
                min="0.1" 
                max="3" 
                step="0.1"
                value={scale}
                onChange={(e) => updateProperty('scaleX', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-zinc-900 rounded-full appearance-none cursor-pointer accent-white hover:accent-zinc-300 transition-all"
            />
        </div>
      </div>

      <div className="p-6 border-t border-white/10 bg-zinc-950/50 backdrop-blur-sm mt-auto">
        <button 
            onClick={handleDownload}
            className="w-full py-3 mb-6 bg-white text-black font-bold uppercase tracking-wider rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
        >
            <Download className="w-4 h-4" />
            Download Design
        </button>
        
        <div className="flex justify-between items-center text-xl font-bold font-mono">
            <span className="text-zinc-400 text-sm uppercase tracking-wider">Total</span>
            <span className="text-white">$55.00</span>
        </div>
        <p className="text-[10px] text-zinc-600 mt-2 text-right uppercase tracking-wider">+ Custom Print Fee</p>
      </div>
    </div>
  );
};
