
import React, { useState, useRef, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatInput from './components/ChatInput';
import CameraModule from './components/CameraModule';
import { generateAIResponse, generateAIImage } from './services/geminiService';
import { Message, ChatState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<ChatState>({
    messages: [
      {
        id: 'welcome',
        role: 'model',
        text: 'مرحباً بك في Disclay GPT. كيف يمكنني مساعدتك اليوم؟ يمكنني حل التمارين، توليد صور احترافية، وتصحيح الأخطاء بكل لغات العالم.'
      }
    ],
    isLoading: false,
    isCameraOpen: false
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.messages]);

  const handleSendMessage = async (text: string, image?: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text,
      image
    };

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true
    }));

    try {
      // Logic for Image Generation intent
      const isImageGen = text.toLowerCase().includes('generate image') || 
                        text.toLowerCase().includes('create image') || 
                        text.includes('ارسم') || 
                        text.includes('انشئ صورة');

      if (isImageGen) {
        const imageUrl = await generateAIImage(text);
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: 'إليك الصورة التي قمت بتوليدها بناءً على طلبك:',
          image: imageUrl,
          isImageGeneration: true
        };
        setState(prev => ({
          ...prev,
          messages: [...prev.messages, aiMessage],
          isLoading: false
        }));
      } else {
        const response = await generateAIResponse(text, image);
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: response.text,
          sources: response.sources
        };
        setState(prev => ({
          ...prev,
          messages: [...prev.messages, aiMessage],
          isLoading: false
        }));
      }
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: 'عذراً، حدث خطأ أثناء معالجة طلبك. يرجى المحاولة مرة أخرى.'
      };
      setState(prev => ({
        ...prev,
        messages: [...prev.messages, errorMessage],
        isLoading: false
      }));
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#050505] text-slate-200 overflow-hidden font-sans" dir="rtl">
      <Sidebar 
        onNewChat={() => setState(p => ({ ...p, messages: [p.messages[0]] }))} 
        onImageGen={() => handleSendMessage("انشئ صورة احترافية لمناظر طبيعية مستقبلية")}
      />

      <main className="flex-1 flex flex-col relative">
        {/* Header (Mobile) */}
        <header className="md:hidden p-4 border-b border-slate-800 flex items-center justify-between">
          <h1 className="text-xl font-bold text-blue-500">Disclay GPT</h1>
          <button className="text-slate-400">
            <i className="fas fa-bars text-xl"></i>
          </button>
        </header>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 md:p-8">
          <div className="max-w-4xl mx-auto space-y-8">
            {state.messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.role === 'user' ? 'justify-start flex-row-reverse' : 'justify-start'} gap-4 animate-fadeIn`}
              >
                <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold shadow-lg ${
                  msg.role === 'user' ? 'bg-slate-700' : 'bg-blue-600'
                }`}>
                  {msg.role === 'user' ? 'U' : 'D'}
                </div>
                
                <div className={`flex flex-col gap-2 max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  {msg.image && !msg.isImageGeneration && (
                    <img src={msg.image} alt="User upload" className="max-w-xs rounded-2xl border-2 border-slate-800 shadow-xl mb-2" />
                  )}
                  
                  <div className={`px-5 py-3 rounded-2xl shadow-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user' 
                      ? 'bg-blue-700 text-white rounded-tr-none' 
                      : 'bg-slate-900 border border-slate-800 text-slate-100 rounded-tl-none'
                  }`}>
                    {msg.text}
                    
                    {msg.isImageGeneration && msg.image && (
                      <div className="mt-4">
                        <img src={msg.image} alt="Generated AI" className="rounded-xl w-full max-w-lg shadow-2xl border border-slate-700" />
                        <a 
                          href={msg.image} 
                          download="disclay-gpt-image.png"
                          className="mt-2 inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium"
                        >
                          <i className="fas fa-download"></i> تحميل الصورة بدقة عالية
                        </a>
                      </div>
                    )}
                  </div>

                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="text-xs text-slate-500 w-full mb-1">المصادر:</span>
                      {msg.sources.map((source, idx) => (
                        <a 
                          key={idx} 
                          href={source.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-xs bg-slate-800/50 hover:bg-slate-800 px-3 py-1 rounded-full text-blue-400 border border-slate-700 transition-colors"
                        >
                          {source.title.length > 25 ? source.title.substring(0, 25) + '...' : source.title}
                          <i className="fas fa-external-link-alt ml-1 opacity-50"></i>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {state.isLoading && (
              <div className="flex justify-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold animate-pulse">
                  D
                </div>
                <div className="bg-slate-900 border border-slate-800 px-5 py-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <ChatInput 
          onSendMessage={handleSendMessage} 
          onOpenCamera={() => setState(p => ({ ...p, isCameraOpen: true }))}
          disabled={state.isLoading}
        />

        {/* Camera Overlay */}
        {state.isCameraOpen && (
          <CameraModule 
            onClose={() => setState(p => ({ ...p, isCameraOpen: false }))}
            onCapture={(base64) => {
              setState(p => ({ ...p, isCameraOpen: false }));
              handleSendMessage("قم بحل هذه المسألة الموجودة في الصورة بدقة وتفصيل.", base64);
            }}
          />
        )}
      </main>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default App;
