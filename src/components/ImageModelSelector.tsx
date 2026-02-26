import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronUp, 
  ChevronDown, 
  Image as ImageIcon,
  Sparkles,
  Zap,
  Palette,
  Camera
} from 'lucide-react';
import { ImageModelType, ThemeType } from '../types';

interface ImageModelSelectorProps {
  activeImageModel: ImageModelType;
  setActiveImageModel: (model: ImageModelType) => void;
  theme: ThemeType;
}

const IMAGE_MODELS = [
  { id: 'dall-e-3', name: 'DALL-E 3', icon: Sparkles, color: 'text-orange-500 bg-orange-100' },
  { id: 'midjourney-v6', name: 'Midjourney v6', icon: Palette, color: 'text-purple-500 bg-purple-100' },
  { id: 'stable-diffusion-xl', name: 'SDXL', icon: Zap, color: 'text-blue-500 bg-blue-100' },
  { id: 'imagen-3', name: 'Imagen 3', icon: Camera, color: 'text-green-500 bg-green-100' },
  { id: 'flux-1', name: 'Flux.1', icon: Sparkles, color: 'text-pink-500 bg-pink-100' },
];

export const ImageModelSelector: React.FC<ImageModelSelectorProps> = ({ activeImageModel, setActiveImageModel, theme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  const currentModel = IMAGE_MODELS.find(m => m.id === activeImageModel) || IMAGE_MODELS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-1.5 bg-transparent rounded-full transition-all duration-200 border border-transparent ${isDark ? 'hover:bg-white/5' : 'hover:bg-slate-100'}`}
      >
        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${currentModel.color}`}>
          <currentModel.icon className="w-3 h-3" />
        </div>
        <span className={`text-sm font-medium transition-colors ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{currentModel.name}</span>
        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className={`absolute bottom-full left-0 mb-2 w-56 rounded-2xl shadow-2xl border overflow-hidden z-50 py-2 transition-colors duration-500 ${isDark ? 'bg-[#1e2330] border-white/10' : 'bg-white border-slate-200'}`}
          >
            <div className="px-2">
              <h4 className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-left ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Image Models</h4>
              <div className="space-y-0.5">
                {IMAGE_MODELS.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => {
                      setActiveImageModel(model.id as ImageModelType);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 ${
                      activeImageModel === model.id 
                        ? isDark ? 'bg-white/10 text-white' : 'bg-bmr-primary/10 text-bmr-primary'
                        : isDark ? 'hover:bg-white/5 text-slate-400' : 'hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${model.color}`}>
                      <model.icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm font-medium flex-1 text-left">{model.name}</span>
                    {activeImageModel === model.id && <div className="w-1.5 h-1.5 rounded-full bg-bmr-primary" />}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
