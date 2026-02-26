import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronUp, 
  ChevronDown, 
  Zap, 
  Sparkles, 
  Cpu, 
  Brain, 
  Search,
  MoreHorizontal,
  ChevronRight
} from 'lucide-react';
import { ModelType, ThemeType } from '../types';

interface ModelSelectorProps {
  activeModel: ModelType;
  setActiveModel: (model: ModelType) => void;
  theme: ThemeType;
}

const MODEL_GROUPS = {
  Basic: [
    { id: 'sider-fusion', name: 'BMR Model Fusion', icon: Zap, color: 'text-purple-500 bg-purple-100' },
    { id: 'gpt-5-mini', name: 'GPT-5 mini', icon: Sparkles, color: 'text-pink-500 bg-pink-100' },
    { id: 'claude-haiku-4.5', name: 'Claude Haiku 4.5', icon: Brain, color: 'text-orange-500 bg-orange-100' },
    { id: 'gemini-3.0-flash', name: 'Gemini 3.0 Flash', icon: Cpu, color: 'text-blue-500 bg-blue-100' },
    { id: 'glm-5', name: 'GLM-5', icon: Zap, color: 'text-black bg-slate-100' },
    { id: 'qwen3-max', name: 'Qwen3-Max', icon: Brain, color: 'text-indigo-500 bg-indigo-100' },
  ],
  Advanced: [
    { id: 'gpt-5.2', name: 'GPT-5.2', icon: Sparkles, color: 'text-red-500 bg-red-100' },
    { id: 'gemini-3-pro', name: 'Gemini 3 Pro', icon: Cpu, color: 'text-cyan-500 bg-cyan-100' },
    { id: 'claude-sonnet-4.6', name: 'Claude Sonnet 4.6', icon: Brain, color: 'text-orange-600 bg-orange-100' },
    { id: 'grok-4', name: 'Grok 4', icon: Zap, color: 'text-black bg-slate-200' },
    { id: 'deepseek-v3.2', name: 'DeepSeek v3.2', icon: Brain, color: 'text-blue-600 bg-blue-100' },
  ]
};

export const ModelSelector: React.FC<ModelSelectorProps> = ({ activeModel, setActiveModel, theme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  const allModels = [...MODEL_GROUPS.Basic, ...MODEL_GROUPS.Advanced];
  const currentModel = allModels.find(m => m.id === activeModel) || allModels[0];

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
            className={`absolute bottom-full left-0 mb-2 w-64 rounded-2xl shadow-2xl border overflow-hidden z-50 py-2 transition-colors duration-500 ${isDark ? 'bg-[#1e2330] border-white/10' : 'bg-white border-slate-200'}`}
          >
            <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
              {Object.entries(MODEL_GROUPS).map(([group, models]) => (
                <div key={group} className="px-2 mb-2">
                  <h4 className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{group}</h4>
                  <div className="space-y-0.5">
                    {models.map((model) => (
                      <button
                        key={model.id}
                        onClick={() => {
                          setActiveModel(model.id as ModelType);
                          setIsOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 ${
                          activeModel === model.id 
                            ? isDark ? 'bg-white/10 text-white' : 'bg-bmr-primary/10 text-bmr-primary'
                            : isDark ? 'hover:bg-white/5 text-slate-400' : 'hover:bg-slate-50 text-slate-600'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${model.color}`}>
                          <model.icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm font-medium flex-1 text-left">{model.name}</span>
                        {activeModel === model.id && <div className="w-1.5 h-1.5 rounded-full bg-bmr-primary" />}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              
              <div className={`border-t mt-2 pt-2 px-2 ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                <button className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 ${isDark ? 'hover:bg-white/5 text-slate-400' : 'hover:bg-slate-50 text-slate-600'}`}>
                  <MoreHorizontal className={`w-5 h-5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
                  <span className="text-sm font-medium flex-1 text-left">Other Models</span>
                  <ChevronRight className={`w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
