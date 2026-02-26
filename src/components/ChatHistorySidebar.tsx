import React, { useState } from 'react';
import { SquarePen, MoreHorizontal, Plus, Search, Filter, LogOut, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { ThemeType } from '../types';

interface ChatHistorySidebarProps {
  onNewChat?: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  theme: ThemeType;
}

export const ChatHistorySidebar: React.FC<ChatHistorySidebarProps> = ({ onNewChat, searchQuery, setSearchQuery, theme }) => {
  const [isFilterActive, setIsFilterActive] = useState(false);

  return (
    <div className={`w-64 h-full flex flex-col backdrop-blur-3xl border-r transition-colors duration-500 ${theme === 'dark' ? 'bg-black/20 border-white/5' : 'bg-slate-50/80 border-slate-200'}`}>
      {/* New Chat Button */}
      <div className="p-4">
        <button 
          onClick={onNewChat}
          className={`w-full flex items-center justify-center gap-2 py-3 px-4 border rounded-xl text-sm font-medium transition-all mb-4 shadow-sm ${theme === 'dark' ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}`}
        >
          <SquarePen className="w-4 h-4" />
          <span>New Chat</span>
        </button>

        {/* Search and Filter */}
        <div className="flex items-center gap-2 mb-6">
          <div className="relative flex-1 group">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${theme === 'dark' ? 'text-slate-500 group-focus-within:text-bmr-primary' : 'text-slate-400 group-focus-within:text-bmr-primary'}`} />
            <input 
              type="text" 
              placeholder="Search session..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full border rounded-xl pl-9 pr-3 py-2 text-xs transition-all ${theme === 'dark' ? 'bg-white/5 border-white/5 text-slate-400 focus:border-white/20' : 'bg-white border-slate-200 text-slate-600 focus:border-bmr-primary'}`}
            />
          </div>
          <div className="relative">
            <button 
              onClick={() => setIsFilterActive(!isFilterActive)}
              className={`p-2 border rounded-xl transition-all shadow-sm ${
                isFilterActive 
                  ? 'bg-bmr-primary/20 border-bmr-primary/40 text-bmr-primary' 
                  : theme === 'dark' ? 'bg-white/5 border-white/5 text-slate-500 hover:text-slate-200' : 'bg-white border-slate-200 text-slate-400 hover:text-slate-900'
              }`}
            >
              <Filter className="w-4 h-4" />
            </button>

            <AnimatePresence>
              {isFilterActive && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className={`absolute right-0 mt-2 w-48 border rounded-xl shadow-xl z-50 p-2 ${theme === 'dark' ? 'bg-[#1e2330] border-white/10' : 'bg-white border-slate-200'}`}
                >
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2 py-1">Filter By</p>
                  <button className={`w-full text-left px-3 py-2 text-xs rounded-lg transition-colors ${theme === 'dark' ? 'text-slate-400 hover:bg-white/5' : 'text-slate-600 hover:bg-slate-50'}`}>All Chats</button>
                  <button className={`w-full text-left px-3 py-2 text-xs rounded-lg transition-colors ${theme === 'dark' ? 'text-slate-400 hover:bg-white/5' : 'text-slate-600 hover:bg-slate-50'}`}>Recent</button>
                  <button className={`w-full text-left px-3 py-2 text-xs rounded-lg transition-colors ${theme === 'dark' ? 'text-slate-400 hover:bg-white/5' : 'text-slate-600 hover:bg-slate-50'}`}>Archived</button>
                  <div className={`h-[1px] my-1 ${theme === 'dark' ? 'bg-white/5' : 'bg-slate-100'}`} />
                  <button className="w-full text-left px-3 py-2 text-xs text-red-500 hover:bg-red-50 rounded-lg transition-colors">Clear Filters</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* History Sections */}
      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-6 px-4">
        {/* Today Section */}
        <div>
          <h3 className={`text-[11px] font-medium px-2 mb-2 uppercase tracking-wider ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>Today</h3>
          <div className="space-y-1">
            <button className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border text-sm text-left group transition-all ${theme === 'dark' ? 'bg-white/5 border-white/10 text-slate-200' : 'bg-white border-slate-200 text-slate-900 shadow-sm'}`}>
              <span className="truncate font-medium">BioMed Realty Portfolio</span>
              <MoreHorizontal className="w-4 h-4 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </div>

        {/* Previous 30 days Section */}
        <div>
          <h3 className={`text-[11px] font-medium px-2 mb-2 uppercase tracking-wider ${theme === 'dark' ? 'text-slate-500' : 'text-slate-400'}`}>Previous 30 days</h3>
          <div className="space-y-1">
            <button className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-left group transition-colors ${theme === 'dark' ? 'hover:bg-white/5 text-slate-400' : 'hover:bg-slate-200/40 text-slate-600'}`}>
              <span className="truncate">Commercial Property Valuation - Q1</span>
              <MoreHorizontal className="w-4 h-4 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </div>
      </div>

      {/* User Profile Section */}
      <div className={`mt-auto p-4 border-t transition-colors duration-500 ${theme === 'dark' ? 'border-white/5' : 'border-slate-200'}`}>
        <div className={`flex items-center gap-3 p-2 rounded-xl transition-colors cursor-pointer group ${theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-slate-100'}`}>
          <div className={`w-10 h-10 rounded-full overflow-hidden ring-1 shadow-sm ${theme === 'dark' ? 'bg-white/10 ring-white/10' : 'bg-slate-200 ring-white'}`}>
            <img 
              src="https://picsum.photos/seed/realtor/100/100" 
              alt="User Profile" 
              className={`w-full h-full object-cover transition-opacity ${theme === 'dark' ? 'opacity-80 group-hover:opacity-100' : ''}`}
              referrerPolicy="no-referrer" 
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className={`text-xs font-bold truncate ${theme === 'dark' ? 'text-slate-200' : 'text-slate-900'}`}>Sarah Chen</p>
              <ChevronUp className="w-3 h-3 text-slate-500 group-hover:text-slate-300 transition-colors" />
            </div>
            <p className="text-[10px] text-slate-500 font-medium truncate">Portfolio Manager</p>
            <p className="text-[9px] text-bmr-primary font-bold uppercase tracking-tighter truncate">Commercial Real Estate</p>
          </div>
        </div>
      </div>
    </div>
  );
};
