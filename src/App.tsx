import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChatHistorySidebar } from './components/ChatHistorySidebar';
import { InputBar } from './components/InputBar';
import { ChatMessage } from './components/ChatMessage';
import { geminiService } from './services/geminiService';
import { Message, ModelType, ImageModelType, ModeType, ThemeType } from './types';
import { chatService } from './services/chatService';
import { Zap, Loader2, Search, Filter, Plus, Moon, Sun } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [activeModel, setActiveModel] = useState<ModelType>('sider-fusion');
  const [activeImageModel, setActiveImageModel] = useState<ImageModelType>('dall-e-3');
  const [mode, setMode] = useState<ModeType>('text');
  const [theme, setTheme] = useState<ThemeType>('dark');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Welcome back, Dr. Chen. I am ready to assist with your BioMed Realty portfolio and real estate inquiries. How can I help you today?',
      timestamp: new Date(),
      model: 'BMR Model Fusion',
      showDashboard: true
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const sessionId = useRef(Math.random().toString(36).substring(7));

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const filteredMessages = messages.filter(msg => 
    msg.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = async (content: string, attachment?: any) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content || (attachment ? `Uploaded ${attachment.name}` : ''),
      timestamp: new Date(),
      attachments: attachment ? [{
        id: 'att-' + Date.now(),
        type: attachment.type,
        name: attachment.name,
        url: attachment.data,
        mimeType: attachment.mimeType
      }] : []
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      let responseText = '';
      let generatedImage = '';

      if (mode === 'image') {
        generatedImage = await geminiService.generateImage(content, activeImageModel);
        responseText = `Generated image using ${activeImageModel}:`;
      } else {
        responseText = await geminiService.generateResponse(
          content, 
          activeModel,
          attachment ? { type: attachment.type, data: attachment.data, mimeType: attachment.mimeType } : undefined
        );
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        timestamp: new Date(),
        model: mode === 'image' ? activeImageModel : activeModel,
        showDashboard: content.toLowerCase().includes('portfolio') || 
                       content.toLowerCase().includes('dashboard') || 
                       content.toLowerCase().includes('performance') ||
                       content.toLowerCase().includes('occupancy'),
        attachments: generatedImage ? [{
          id: 'gen-' + Date.now(),
          type: 'image',
          name: 'Generated Image',
          url: generatedImage,
          mimeType: 'image/png'
        }] : []
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error: any) {
      console.error(error);
      let friendlyMessage = "I encountered an error processing your request.";
      
      if (error.message?.includes("API key not valid")) {
        friendlyMessage = "The Gemini API key appears to be invalid. Please check your configuration.";
      } else if (error.message?.includes("blocked by safety filters")) {
        friendlyMessage = "This request was blocked by safety filters. Please try a different query.";
      }

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: friendlyMessage,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const handleNewChat = () => {
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: 'New session started. How can I help you with your BioMed Realty portfolio today?',
        timestamp: new Date(),
        model: 'BMR Model Fusion'
      }
    ]);
    sessionId.current = Math.random().toString(36).substring(7);
  };

  return (
    <div className={`flex h-screen w-full overflow-hidden ${theme === 'dark' ? 'bg-[#020617] text-slate-200' : 'bg-[#f8fafc] text-slate-800'}`}>
      {/* Left Pane: Chat History */}
      <ChatHistorySidebar 
        onNewChat={handleNewChat} 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        theme={theme}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className={`h-16 flex items-center justify-between px-8 border-b transition-colors duration-500 ${theme === 'dark' ? 'border-white/5 bg-black/10' : 'border-slate-200 bg-white/80'} backdrop-blur-md z-10`}>
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <h2 className={`text-xs font-bold flex items-center gap-2 uppercase tracking-widest ${theme === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                {activeTab === 'chat' ? 'Real Estate Intelligence' : activeTab === 'docs' ? 'Property Intelligence' : 'Workspace'}
                <div className="w-1.5 h-1.5 rounded-full bg-bmr-primary animate-pulse" />
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-2 rounded-full transition-all duration-300 ${theme === 'dark' ? 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900'}`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <div className={`px-3 py-1 rounded-full border text-[10px] font-mono transition-colors duration-500 ${theme === 'dark' ? 'bg-white/5 border-white/10 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
              {sessionId.current}
            </div>
          </div>
        </header>

        {/* Chat Area */}
        <div 
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto px-8 py-10 custom-scrollbar scroll-smooth"
        >
          <div className="max-w-4xl mx-auto min-h-full flex flex-col">
            {messages.length <= 1 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 flex flex-col items-center justify-center text-center mb-12"
              >
                <h1 className={`text-4xl md:text-6xl font-bold mb-4 tracking-tight bg-clip-text text-transparent ${theme === 'dark' ? 'bg-gradient-to-b from-white via-white to-white/40' : 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-600'}`}>
                  Good evening, Sarah
                </h1>
                <p className={`text-xl md:text-2xl font-light max-w-lg mx-auto ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>
                  What can I help you with today?
                </p>
              </motion.div>
            )}

            <div className={messages.length <= 1 ? 'hidden' : 'block'}>
              <AnimatePresence mode="popLayout">
                {filteredMessages.map((msg) => (
                  <ChatMessage key={msg.id} message={msg} theme={theme} />
                ))}
              </AnimatePresence>
            </div>
            
            {isLoading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-4 mb-8"
              >
                <div className="w-10 h-10 rounded-xl bg-bmr-primary/20 border border-bmr-primary/30 flex items-center justify-center animate-pulse shadow-lg shadow-bmr-primary/10">
                  <Zap className="text-bmr-primary w-5 h-5" />
                </div>
                <div className="glass-panel p-5 flex items-center gap-3 border-white/5">
                  <Loader2 className="w-4 h-4 animate-spin text-bmr-primary" />
                  <span className="text-xs text-slate-400 font-medium italic">
                    {mode === 'image' ? 'Generating futuristic property visualization...' : 'Analyzing real estate market data...'}
                  </span>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Input Area */}
        <div className="relative z-20">
          <InputBar 
            onSendMessage={handleSendMessage} 
            isLoading={isLoading} 
            activeModel={activeModel}
            setActiveModel={setActiveModel}
            activeImageModel={activeImageModel}
            setActiveImageModel={setActiveImageModel}
            mode={mode}
            setMode={setMode}
            theme={theme}
          />
        </div>

        {/* Quick Actions (only shown when no messages) */}
        {messages.length <= 1 && (
          <div className="max-w-4xl mx-auto w-full px-6 pb-12 flex flex-wrap justify-center gap-2">
            {['Analyze portfolio', 'Market trends', 'Property valuation', 'Investment strategy', 'Risk assessment'].map((action) => (
              <button 
                key={action}
                onClick={() => handleSendMessage(action)}
                className={`px-4 py-2 rounded-full border text-sm transition-all backdrop-blur-sm ${theme === 'dark' ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 shadow-sm'}`}
              >
                {action}
              </button>
            ))}
          </div>
        )}

        {/* Background Accents */}
        <div className={`absolute top-1/4 -left-40 w-[500px] h-[500px] blur-[120px] pointer-events-none rounded-full animate-pulse transition-colors duration-500 ${theme === 'dark' ? 'bg-blue-500/20' : 'bg-blue-400/10'}`} />
        <div className={`absolute bottom-1/4 -right-40 w-[500px] h-[500px] blur-[120px] pointer-events-none rounded-full animate-pulse transition-colors duration-500 ${theme === 'dark' ? 'bg-cyan-500/20' : 'bg-cyan-400/10'}`} style={{ animationDelay: '1s' }} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] blur-[150px] pointer-events-none rounded-full transition-colors duration-500 ${theme === 'dark' ? 'bg-indigo-500/10' : 'bg-indigo-400/5'}`} />
      </main>
    </div>
  );
}
