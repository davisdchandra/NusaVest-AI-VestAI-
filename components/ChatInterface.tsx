
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { geminiService } from '../services/geminiService';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Selamat datang (Welcome). I am the NusaAI Assistant from Nusavest. I can help you explore Indonesia's National Strategic Projects and guide you through our official 3-step investment process. \n\nHow can I assist your investment strategy today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isLoading]);

  const handleSend = async (forcedInput?: string) => {
    const textToSend = forcedInput || input;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', text: textToSend, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const response = await geminiService.sendMessage(history, textToSend);
      
      const modelMsg: Message = {
        role: 'model',
        text: response.text,
        timestamp: new Date(),
        groundingUrls: response.groundingUrls
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, {
        role: 'model',
        text: "Mohon maaf, I encountered an error. Please check your connection or try again later.",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col flex-1 bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
      {/* Chat Header */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 bg-[#1DB4B4] rounded-2xl flex items-center justify-center font-black text-xl shadow-lg rotate-3 text-white">N</div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-900 rounded-full"></div>
          </div>
          <div>
            <h2 className="font-bold text-base leading-none mb-1">NusaAI Assistant</h2>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Official Nusavest Advisor</span>
            </div>
          </div>
        </div>
        <div className="hidden sm:flex flex-col items-end">
          <span className="text-[10px] text-slate-400 font-bold uppercase">Grounded By</span>
          <span className="text-xs font-bold text-[#1DB4B4]">Google Gemini</span>
        </div>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#f8fafc]">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
            <div className={`group relative max-w-[85%] p-4 rounded-2xl shadow-sm ${
              msg.role === 'user' 
                ? 'bg-slate-900 text-white rounded-tr-none' 
                : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
            }`}>
              <div className="text-[13px] md:text-sm whitespace-pre-wrap leading-relaxed">
                {msg.text}
              </div>
              
              {msg.groundingUrls && msg.groundingUrls.length > 0 && (
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <p className="text-[9px] font-black text-slate-400 uppercase mb-2 flex items-center gap-1">
                    <svg className="w-3 h-3 text-[#1DB4B4]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    Verified Reference Sources:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.groundingUrls.map((url, idx) => (
                      <a 
                        key={idx} 
                        href={url.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[10px] text-blue-600 hover:text-blue-800 hover:bg-blue-100 bg-blue-50 px-2 py-1 rounded-md border border-blue-100 transition-colors font-medium flex items-center gap-1"
                      >
                        {url.title.length > 25 ? url.title.substring(0, 25) + '...' : url.title}
                        <svg className="w-2 h-2" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" /></svg>
                      </a>
                    ))}
                  </div>
                </div>
              )}
              
              <div className={`text-[9px] mt-2 font-bold uppercase tracking-tighter opacity-50 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-200 shadow-sm flex items-center gap-2">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-[#1DB4B4]/70 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-[#1DB4B4]/70 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 bg-[#1DB4B4]/70 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase ml-2">Accessing Nusavest Protocol...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Form */}
      <div className="p-4 bg-white border-t border-slate-100">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="relative flex items-center"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about projects or the investment process..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-[#1DB4B4] focus:bg-white transition-all outline-none pr-16"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 bg-slate-900 text-white p-2.5 rounded-xl hover:bg-[#1DB4B4] transition-all disabled:opacity-30 disabled:hover:bg-slate-900 shadow-lg group"
          >
            <svg className={`w-5 h-5 group-hover:translate-x-0.5 transition-transform ${isLoading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </form>
        <div className="mt-3 flex gap-2 justify-center flex-wrap">
          <button onClick={() => handleSend("Explain the investment process")} className="text-[10px] font-bold text-slate-500 hover:text-[#1DB4B4] hover:border-[#1DB4B4]/30 border border-slate-200 rounded-full px-3 py-1 transition-all uppercase tracking-tight bg-white">Investment Process</button>
          <button onClick={() => handleSend("Show waste-to-energy projects")} className="text-[10px] font-bold text-slate-500 hover:text-[#1DB4B4] hover:border-[#1DB4B4]/30 border border-slate-200 rounded-full px-3 py-1 transition-all uppercase tracking-tight bg-white">PSEL Projects</button>
          <button onClick={() => handleSend("Tell me about Labuan Bajo airport")} className="text-[10px] font-bold text-slate-500 hover:text-[#1DB4B4] hover:border-[#1DB4B4]/30 border border-slate-200 rounded-full px-3 py-1 transition-all uppercase tracking-tight bg-white">Komodo Airport</button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
