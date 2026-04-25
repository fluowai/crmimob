import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  RefreshCcw,
  AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY;

export default function AIChat() {
  const [messages, setMessages] = useState<{ role: 'ai' | 'user', text: string }[]>([
    { role: 'ai', text: 'Olá! Sou o assistente inteligente da Imobzy. Como posso ajudar na sua operação hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      if (!API_KEY) throw new Error("Chave de API não configurada.");
      
      const genAI = new GoogleGenAI(API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      const prompt = `Você é um assistente sênior de um CRM Imobiliário chamado Imobzy. 
      Ajude o usuário com tarefas como qualificação de leads, sugestão de textos para WhatsApp, 
      estratégias de follow-up e análise de imóveis.
      
      Contexto do usuário: ${userMsg}`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      setMessages(prev => [...prev, { role: 'ai', text }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: 'Desculpe, tive um problema técnico ao processar sua solicitação. Verifique se a API Key do Gemini está configurada.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
      <header className="px-8 py-6 border-b border-slate-50 flex justify-between items-center bg-slate-900 text-white">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20">
            <Bot size={24} />
          </div>
          <div>
            <h2 className="font-bold">Agente Copilot</h2>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Inteligência Ativa</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => setMessages([{ role: 'ai', text: 'Olá! Sou o assistente inteligente da Imobzy. Como posso ajudar na sua operação hoje?' }])}
          className="p-2 text-slate-400 hover:text-white transition-colors"
        >
          <RefreshCcw size={18} />
        </button>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "flex gap-4 max-w-[85%]",
              msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
              msg.role === 'ai' ? "bg-brand-primary/10 text-brand-primary" : "bg-slate-100 text-slate-600"
            )}>
              {msg.role === 'ai' ? <Sparkles size={16} /> : <User size={16} />}
            </div>
            <div className={cn(
              "p-4 rounded-2xl text-sm leading-relaxed",
              msg.role === 'ai' ? "bg-slate-50 text-slate-800 rounded-tl-none border border-slate-100" : "bg-brand-primary text-white rounded-tr-none shadow-lg shadow-brand-primary/10"
            )}>
              {msg.text}
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex gap-4 max-w-[85%]">
            <div className="w-8 h-8 rounded-lg bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
               <Sparkles size={16} className="animate-pulse" />
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl rounded-tl-none flex gap-1 items-center">
              <div className="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <div className="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <div className="w-1 h-1 bg-slate-300 rounded-full animate-bounce" />
            </div>
          </div>
        )}
      </div>

      <footer className="p-6 border-t border-slate-50 bg-slate-50/50">
        <div className="relative group">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Pergunte algo ou peça para qualificar um lead..."
            className="w-full pl-6 pr-14 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-brand-primary/10 transition-all group-hover:border-slate-300"
          />
          <button 
            disabled={!input.trim() || isTyping}
            onClick={handleSend}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-brand-primary text-white rounded-xl flex items-center justify-center hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand-primary/20"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-[10px] text-center text-slate-400 mt-4 font-medium uppercase tracking-widest">
          Powered by Gemini AI • Imobzy Intelligence Engine
        </p>
      </footer>
    </div>
  );
}
