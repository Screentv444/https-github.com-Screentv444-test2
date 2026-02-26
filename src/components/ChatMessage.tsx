import React from 'react';
import { motion } from 'motion/react';
import { User, Bot, Copy, ThumbsUp, ThumbsDown, Share2, Zap } from 'lucide-react';
import { Message, ThemeType } from '../types';
import { PortfolioDashboard } from './PortfolioDashboard';

interface ChatMessageProps {
  message: Message;
  theme: ThemeType;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, theme }) => {
  const isBot = message.role === 'assistant';
  const isDark = theme === 'dark';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-4 mb-8 ${isBot ? '' : 'flex-row-reverse'}`}
    >
      <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center transition-all duration-500 ${
        isBot 
          ? isDark ? 'bg-bmr-primary/20 border border-bmr-primary/30 shadow-lg shadow-bmr-primary/10' : 'bg-bmr-primary/10 border border-bmr-primary/20 shadow-sm'
          : isDark ? 'bg-white/10 border border-white/10' : 'bg-slate-100 border border-slate-200'
      }`}>
        {isBot ? <Zap className="text-bmr-primary w-5 h-5" /> : <User className={`${isDark ? 'text-slate-400' : 'text-slate-500'} w-5 h-5`} />}
      </div>

      <div className={`flex flex-col max-w-[80%] ${isBot ? 'items-start' : 'items-end'}`}>
        <div className={`p-5 rounded-3xl transition-all duration-500 ${
          isBot 
            ? isDark ? 'bg-white/5 border border-white/10 text-slate-200' : 'bg-white border border-slate-200 text-slate-800 shadow-sm'
            : isDark ? 'bg-white text-black shadow-xl shadow-white/5' : 'bg-slate-900 text-white shadow-lg shadow-slate-900/10'
        }`}>
          {message.attachments && message.attachments.length > 0 && (
            <div className="mb-4 space-y-2">
              {message.attachments.map(att => (
                <div key={att.id} className={`flex items-center gap-3 p-2 rounded-lg border transition-colors duration-500 ${isBot ? isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-100' : isDark ? 'bg-black/10 border-black/10' : 'bg-white/10 border-white/10'}`}>
                  {att.type === 'image' ? (
                    <img src={att.url} className="w-20 h-20 rounded object-cover" alt="Uploaded" />
                  ) : (
                    <div className={`w-10 h-10 rounded flex items-center justify-center ${isBot ? 'bg-bmr-primary/20' : 'bg-black/20'}`}>
                      <Zap className={`w-5 h-5 ${isBot ? 'text-bmr-primary' : isDark ? 'text-black' : 'text-white'}`} />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-bold truncate ${isBot ? isDark ? 'text-slate-200' : 'text-slate-900' : 'text-white'}`}>{att.name}</p>
                    <p className={`text-[10px] uppercase ${isBot ? 'text-slate-500' : isDark ? 'text-black/60' : 'text-white/60'}`}>{att.type}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          <div className={`prose prose-sm max-w-none transition-colors duration-500 ${isBot ? isDark ? 'prose-invert' : 'text-slate-700' : 'text-white'}`}>
            {message.content.split('\n').map((line, i) => (
              <p key={i} className="mb-2 last:mb-0">{line}</p>
            ))}
          </div>

          {message.showDashboard && (
            <div className="mt-6 w-full min-w-[300px] md:min-w-[600px]">
              <PortfolioDashboard theme={theme} />
            </div>
          )}
        </div>

        {isBot && (
          <div className="flex items-center gap-4 mt-3 px-2">
            <button className={`${isDark ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-bmr-primary'} transition-colors`}><ThumbsUp className="w-4 h-4" /></button>
            <button className={`${isDark ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-bmr-primary'} transition-colors`}><ThumbsDown className="w-4 h-4" /></button>
            <button className={`${isDark ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-bmr-primary'} transition-colors ml-2`}><Copy className="w-4 h-4" /></button>
            <button className={`${isDark ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-bmr-primary'} transition-colors`}><Share2 className="w-4 h-4" /></button>
            <span className={`text-[10px] font-mono ml-4 uppercase tracking-widest transition-colors ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
              {message.model || 'BMR Fusion'}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
