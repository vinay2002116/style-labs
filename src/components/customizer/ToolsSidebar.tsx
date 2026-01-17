'use client';

import { PRODUCT_TYPES, BASE_COLORS } from '@/lib/constants';
import { Shirt, Upload, Type, Palette, MonitorPlay } from 'lucide-react'; // MonitorPlay as placeholder
import { cn } from '@/lib/utils'; // Assuming shadcn-like utils exist, else will create

// Basic Utils if not present
// function cn(...inputs: (string | undefined | null | false)[]) {
//   return inputs.filter(Boolean).join(' ');
// }
// Wait, I should import clsx and tailwind-merge in a real lib file if not present.
// For now, I'll inline a simple version or assume it's there. 
// Actually, I'll check if src/lib/utils.ts exists. If not, I'll create it.

interface ToolsSidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  activeProduct: string;
  setActiveProduct: (id: string) => void;
  activeColor: string;
  setActiveColor: (color: string) => void;
  handleUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  addText: () => void;
}

export const ToolsSidebar = ({
  currentTab,
  setCurrentTab,
  activeProduct,
  setActiveProduct,
  activeColor,
  setActiveColor,
  handleUpload,
  addText,
}: ToolsSidebarProps) => {
  const renderContent = () => {
    switch (currentTab) {
      case 'product':
        return (
          <div className="grid grid-cols-2 gap-4">
            {PRODUCT_TYPES.map((product) => (
              <button
                key={product.id}
                onClick={() => setActiveProduct(product.id)}
                className={cn(
                  "flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all",
                  activeProduct === product.id
                    ? "border-white bg-zinc-800"
                    : "border-zinc-800 hover:border-zinc-700 bg-zinc-900"
                )}
              >
                {/* Image Placeholder */}
                <div className="w-16 h-16 bg-zinc-800 rounded-md mb-2 overflow-hidden relative">
                   <img src={product.image} alt={product.name} className="object-cover w-full h-full opacity-80" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  {product.name}
                </span>
              </button>
            ))}
          </div>
        );
      case 'color':
        return (
          <div className="grid grid-cols-3 gap-4">
            {BASE_COLORS.map((color) => (
              <button
                key={color.name}
                onClick={() => setActiveColor(color.value)}
                className={cn(
                  "w-12 h-12 rounded-full border-2 transition-transform hover:scale-110",
                  activeColor === color.value ? "border-white scale-110" : "border-zinc-800"
                )}
                style={{ backgroundColor: color.value }}
                title={color.name}
              />
            ))}
          </div>
        );
      case 'upload':
        return (
          <div className="flex flex-col gap-4">
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-zinc-700 rounded-xl hover:border-white hover:bg-zinc-900 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-zinc-400 mb-2" />
              <span className="text-sm text-zinc-500 font-medium">Upload Image</span>
              <input type="file" className="hidden" accept="image/*" onChange={handleUpload} />
            </label>
            <p className="text-xs text-zinc-500 text-center">
              Supports: PNG, JPG, WEBP
            </p>
          </div>
        );
      case 'text':
        return (
          <div className="flex flex-col gap-4">
            <button
              onClick={addText}
              className="flex items-center justify-center w-full p-4 bg-zinc-100 text-zinc-950 font-bold uppercase tracking-wider rounded-xl hover:bg-white transition-colors"
            >
              <Type className="w-5 h-5 mr-2" />
              Add Heading
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  const tabs = [
    { id: 'product', icon: Shirt, label: 'Product' },
    { id: 'upload', icon: Upload, label: 'Upload' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'color', icon: Palette, label: 'Color' },
  ];

  return (
    <div className="flex h-full border-r border-zinc-800 bg-zinc-950 text-white">
      {/* Icon Navigation (Leftmost strip) */}
      <div className="flex flex-col w-24 border-r border-white/10 bg-zinc-950 py-6 items-center gap-8 z-50">
         {/* LOGO */}
         <div className="w-12 h-12 mb-4">
            <img src="/logo_light.png" alt="Style Labs" className="w-full h-full object-contain opacity-90" />
         </div>

        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCurrentTab(tab.id)}
            className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ease-out relative group",
              currentTab === tab.id
                ? "bg-white text-black shadow-lg shadow-white/20 scale-100"
                : "text-zinc-500 hover:text-white hover:bg-white/10 hover:scale-105"
            )}
            title={tab.label}
          >
            <tab.icon className="w-6 h-6 stroke-[1.5px]" />
            {currentTab === tab.id && (
                <div className="absolute -right-[17px] w-1 h-8 bg-white/50 rounded-l-full blur-[2px]" />
            )}
          </button>
        ))}
      </div>

      {/* Panel Content */}
      <div className="w-80 p-6 overflow-y-auto bg-zinc-950 border-r border-white/5 shadow-2xl z-40">
        <h2 className="text-xl font-black uppercase tracking-widest mb-6 text-white font-sans">
          {tabs.find(t => t.id === currentTab)?.label}
        </h2>
        {renderContent()}
      </div>
    </div>
  );
};
