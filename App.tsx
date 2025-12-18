
import React from 'react';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-2xl h-[800px] flex flex-col">
        <div className="mb-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-8 h-8 bg-[#1DB4B4] text-white rounded flex items-center justify-center font-bold">N</div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 uppercase">Nusa<span className="text-[#1DB4B4]">vest</span> AI</span>
          </div>
          <p className="text-slate-500 text-sm italic font-medium">Strategic Investment Intelligence for Indonesian Government Projects</p>
        </div>
        
        {/* The standalone Chatbot component */}
        <ChatInterface />
        
        <div className="mt-4 text-center">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
            Official National Strategic Project (PSN) Portal • Powered by NusaAI Assistant
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
