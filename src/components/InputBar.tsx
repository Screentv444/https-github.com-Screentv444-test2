import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Paperclip, 
  Mic, 
  Image as ImageIcon, 
  Smile,
  X,
  Loader2,
  Sparkles,
  Square,
  Layout,
  Check,
  Plus
} from 'lucide-react';
import { ModelSelector } from './ModelSelector';
import { ImageModelSelector } from './ImageModelSelector';
import { ModelType, ImageModelType, ModeType, ThemeType } from '../types';

interface InputBarProps {
  onSendMessage: (message: string, attachment?: any) => void;
  isLoading: boolean;
  activeModel: ModelType;
  setActiveModel: (model: ModelType) => void;
  activeImageModel: ImageModelType;
  setActiveImageModel: (model: ImageModelType) => void;
  mode: ModeType;
  setMode: (mode: ModeType) => void;
  theme: ThemeType;
}

export const InputBar: React.FC<InputBarProps> = ({ 
  onSendMessage, 
  isLoading, 
  activeModel, 
  setActiveModel,
  activeImageModel,
  setActiveImageModel,
  mode,
  setMode,
  theme
}) => {
  const [input, setInput] = useState('');
  const [attachment, setAttachment] = useState<any>(null);
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInterimTranscript(transcript);
      };

      recognitionRef.current.onend = () => {
        // We don't automatically stop unless the user clicks check/cancel
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setInterimTranscript('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const confirmVoice = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setInput(prev => (prev ? prev + ' ' : '') + interimTranscript);
    setInterimTranscript('');
    setIsListening(false);
  };

  const cancelVoice = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setInterimTranscript('');
    setIsListening(false);
  };

  const handleSend = () => {
    if ((input.trim() || attachment) && !isLoading) {
      onSendMessage(input, attachment);
      setInput('');
      setAttachment(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'document') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setAttachment({
          type,
          name: file.name,
          data: event.target?.result as string,
          mimeType: file.type
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto w-full px-6 pb-8">
      <div className="relative">
        <AnimatePresence>
          {attachment && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-full left-0 mb-4 p-3 glass-panel flex items-center gap-3 min-w-[200px]"
            >
              {attachment.type === 'image' ? (
                <img src={attachment.data} className="w-12 h-12 rounded-lg object-cover" alt="Preview" />
              ) : (
                <div className="w-12 h-12 rounded-lg bg-bmr-primary/10 flex items-center justify-center">
                  <Paperclip className="text-bmr-primary w-6 h-6" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">{attachment.name}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">{attachment.type}</p>
              </div>
              <button onClick={() => setAttachment(null)} className="p-1 hover:bg-slate-100 rounded-full transition-colors">
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="dark-input-panel p-2 flex flex-col gap-2 transition-all duration-300">
          <AnimatePresence mode="wait">
            {isListening ? (
              <motion.div 
                key="voice-ui"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="flex items-center gap-4 px-4 py-4 min-h-[56px]"
              >
                <Plus className={`w-5 h-5 ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`} />
                
                <div className="flex-1 flex items-center justify-center gap-1 h-8">
                  {[...Array(24)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ 
                        height: [8, Math.random() * 32 + 8, 8],
                      }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 0.5 + Math.random() * 0.5,
                        ease: "easeInOut"
                      }}
                      className={`w-1 rounded-full ${theme === 'dark' ? 'bg-slate-600' : 'bg-slate-300'}`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={cancelVoice}
                    className={`p-2 rounded-full transition-all ${theme === 'dark' ? 'text-slate-500 hover:text-red-400 hover:bg-red-400/10' : 'text-slate-400 hover:text-red-500 hover:bg-red-50'}`}
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={confirmVoice}
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${theme === 'dark' ? 'border-white/20 hover:bg-white hover:text-black' : 'border-slate-900 hover:bg-slate-900 hover:text-white'}`}
                  >
                    <Check className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="input-ui"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-2"
              >
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={mode === 'text' ? "Ask anything..." : "Describe the image you want to generate..."}
                  className={`flex-1 bg-transparent border-none focus:ring-0 py-3 px-4 resize-none max-h-40 min-h-[48px] custom-scrollbar transition-colors duration-500 ${theme === 'dark' ? 'text-white placeholder:text-slate-500' : 'text-slate-900 placeholder:text-slate-400'}`}
                  rows={1}
                />

                <div className="flex items-center justify-between px-2 pb-1">
                  <div className="flex items-center gap-1">
                    <div className={`flex items-center gap-1 p-1 rounded-full border transition-colors duration-500 ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-100 border-slate-200'}`}>
                      <div 
                        className={`transition-all duration-300 rounded-full ${mode === 'text' ? theme === 'dark' ? 'bg-white/10 shadow-sm ring-1 ring-white/10' : 'bg-white shadow-sm ring-1 ring-slate-200' : 'opacity-40 grayscale cursor-pointer hover:opacity-70'}`}
                        onClick={() => setMode('text')}
                      >
                        <div className={mode === 'text' ? '' : 'pointer-events-none'}>
                          <ModelSelector activeModel={activeModel} setActiveModel={setActiveModel} theme={theme} />
                        </div>
                      </div>
                      <div 
                        className={`transition-all duration-300 rounded-full ${mode === 'image' ? theme === 'dark' ? 'bg-white/10 shadow-sm ring-1 ring-white/10' : 'bg-white shadow-sm ring-1 ring-slate-200' : 'opacity-40 grayscale cursor-pointer hover:opacity-70'}`}
                        onClick={() => setMode('image')}
                      >
                        <div className={mode === 'image' ? '' : 'pointer-events-none'}>
                          <ImageModelSelector activeImageModel={activeImageModel} setActiveImageModel={setActiveImageModel} theme={theme} />
                        </div>
                      </div>
                    </div>
                    
                    <div className={`h-4 w-[1px] mx-2 ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`} />
                    
                    <button 
                      onClick={() => imageInputRef.current?.click()}
                      className={`p-2 rounded-xl transition-all ${theme === 'dark' ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-400 hover:text-bmr-primary hover:bg-slate-100'}`}
                    >
                      <ImageIcon className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className={`p-2 rounded-xl transition-all ${theme === 'dark' ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-400 hover:text-bmr-primary hover:bg-slate-100'}`}
                    >
                      <Paperclip className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={toggleListening}
                      className={`p-2 rounded-xl transition-all ${
                        isListening 
                          ? 'text-red-400 bg-red-400/10 animate-pulse' 
                          : theme === 'dark' ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-400 hover:text-bmr-primary hover:bg-slate-100'
                      }`}
                    >
                      <Mic className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleSend}
                      disabled={isLoading || (!input.trim() && !attachment)}
                      className={`p-2.5 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        isLoading || (!input.trim() && !attachment)
                          ? theme === 'dark' ? 'bg-white/5 text-slate-600' : 'bg-slate-100 text-slate-300'
                          : theme === 'dark' ? 'bg-white text-black shadow-lg shadow-white/10 hover:scale-105 active:scale-95' : 'bg-slate-900 text-white shadow-lg shadow-slate-900/10 hover:scale-105 active:scale-95'
                      }`}
                    >
                      {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        onChange={(e) => handleFileChange(e, 'document')}
        accept=".pdf,.doc,.docx,.xls,.xlsx"
      />
      <input 
        type="file" 
        ref={imageInputRef} 
        className="hidden" 
        onChange={(e) => handleFileChange(e, 'image')}
        accept="image/*"
      />
    </div>
  );
};
