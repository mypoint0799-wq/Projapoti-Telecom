import React, { useState } from 'react';
import { Product } from '../../types';
import { 
  X, 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  Smartphone, 
  Zap, 
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

interface AiAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

interface Message {
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

export const AiAdvisorModal: React.FC<AiAdvisorModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: "Assalamu Alaikum! I am Projapoti AI, your official mobile & gadget advisor for PROJAPOTI TELECOM. What is your budget or target phone specs? I can recommend smartphones, fast chargers, or compare models for you!",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputMsg, setInputMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const quickPrompts = [
    'Best camera phone under ৳35,000?',
    'Compare iPhone 16 Pro and Galaxy S25 Ultra',
    'Which fast charger for Samsung & iPhone?',
    'Phones with 5000mAh battery & official warranty',
  ];

  const handleSend = async (textToSend?: string) => {
    const msg = textToSend || inputMsg;
    if (!msg.trim() || isLoading) return;

    const userMessageObj: Message = {
      sender: 'user',
      text: msg,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessageObj]);
    setInputMsg('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: msg,
          currentProducts: products,
        }),
      });

      const data = await res.json();

      const aiReplyObj: Message = {
        sender: 'ai',
        text: data.reply || 'I am happy to assist! Please check out our featured devices at PROJAPOTI TELECOM.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiReplyObj]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'I apologize, I am temporarily having trouble fetching recommendations. You can browse our catalogue directly above or contact our store hotline +880 1700-000000!',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
      <div className="bg-[#121218] text-slate-100 w-full max-w-xl h-[80vh] rounded-3xl shadow-2xl border border-white/10 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 text-white flex justify-between items-center border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-500 to-indigo-500 p-0.5 shadow-md">
              <div className="w-full h-full bg-[#0A0A0C] rounded-[14px] flex items-center justify-center text-pink-400">
                <Sparkles className="w-5 h-5 text-yellow-300" />
              </div>
            </div>
            <div>
              <h3 className="text-sm font-extrabold flex items-center space-x-1.5 text-slate-100">
                <span>Projapoti AI Phone Advisor</span>
                <span className="bg-pink-500/20 text-pink-300 border border-pink-500/30 text-[9px] px-2 py-0.5 rounded-full uppercase">
                  Gemini 3.6
                </span>
              </h3>
              <p className="text-[11px] text-slate-400">
                Instant smart recommendations for smartphones & gadgets
              </p>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-full text-slate-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#0D0D12]">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start space-x-2.5 ${
                m.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {m.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-indigo-950 text-pink-400 border border-indigo-500/30 flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-xs">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[82%] p-3.5 rounded-2xl text-xs whitespace-pre-line leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-tr-none font-medium shadow-sm'
                    : 'bg-[#181822] text-slate-100 border border-white/10 rounded-tl-none shadow-xs font-sans'
                }`}
              >
                {m.text}
                <div
                  className={`text-[9px] mt-1 text-right ${
                    m.sender === 'user' ? 'text-indigo-200' : 'text-slate-500'
                  }`}
                >
                  {m.time}
                </div>
              </div>

              {m.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-pink-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-xs">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center space-x-2 text-xs text-indigo-400 font-semibold p-2">
              <RefreshCw className="w-4 h-4 animate-spin text-pink-400" />
              <span>Projapoti AI is analyzing phone specifications...</span>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3 py-2 bg-[#121218] border-t border-white/10 flex items-center space-x-1.5 overflow-x-auto text-[11px]">
          <span className="text-slate-500 font-bold text-[10px] uppercase">Quick:</span>
          {quickPrompts.map((qp, i) => (
            <button
              key={i}
              onClick={() => handleSend(qp)}
              className="px-2.5 py-1 rounded-full bg-[#181822] text-slate-300 border border-white/10 font-medium hover:bg-[#20202E] hover:text-white whitespace-nowrap transition-all"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-[#121218] border-t border-white/10 flex items-center space-x-2">
          <input
            type="text"
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask AI: e.g. Suggest phone with 120Hz display under 25k BDT..."
            className="flex-1 px-4 py-2.5 rounded-2xl bg-[#181822] border border-white/10 text-xs font-semibold text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
          <button
            onClick={() => handleSend()}
            disabled={isLoading || !inputMsg.trim()}
            className="p-2.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white rounded-2xl font-bold disabled:opacity-50 transition-all shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
