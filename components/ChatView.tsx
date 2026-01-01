
import React, { useState, useEffect, useRef } from 'react';
import { Search, Send, Phone, MoreVertical, Paperclip, Smile, ChevronLeft, Loader2, CheckCheck, User, Zap } from 'lucide-react';
import { MOCK_CHATS } from '../constants';
import { GoogleGenAI } from "@google/genai";

interface Message {
  id: number;
  sender: 'parent' | 'teacher';
  text: string;
  time: string;
  isStreaming?: boolean;
}

const ChatView: React.FC = () => {
  const [selectedChatId, setSelectedChatId] = useState<number>(MOCK_CHATS[0].id);
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // User is logged in as Parent (Simulated)
  const activeUser = { full_name: "Andi (Orang Tua Alya)", role: "parent" };

  const [chatHistory, setChatHistory] = useState<Record<number, Message[]>>({
    1: [
      { id: 1, sender: 'parent', text: 'Selamat pagi Bu Dewi, mau tanya kabar Alya hari ini?', time: '08:30' },
      { id: 2, sender: 'teacher', text: 'Selamat pagi Pak Andi! Alya hari ini sangat ceria dan sedang asyik bermain manik angka.', time: '08:45' }
    ]
  });

  const activeChat = MOCK_CHATS.find(c => c.id === selectedChatId) || MOCK_CHATS[0];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isTyping]);

  const handleSend = async () => {
    if (!message.trim() || isTyping) return;

    const parentMsgText = message;
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // 1. Add Parent (User) Message
    const newParentMsg: Message = {
      id: Date.now(),
      sender: 'parent',
      text: parentMsgText,
      time: timeNow
    };

    setChatHistory(prev => ({
      ...prev,
      [selectedChatId]: [...(prev[selectedChatId] || []), newParentMsg]
    }));
    
    setMessage('');

    // 2. Start AI Teacher (Ibu Dewi) Response Simulation
    setTimeout(async () => {
      setIsTyping(true);
      
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const responseStream = await ai.models.generateContentStream({
          model: 'gemini-3-flash-preview',
          contents: `Pesan dari Orang Tua: "${parentMsgText}"`,
          config: {
            systemInstruction: `Anda adalah Ibu Dewi Kartika, S.Pd, seorang guru PAUD Montessori yang ramah, profesional, dan sangat menyayangi siswanya. 
            Anda sedang membalas chat dari orang tua bernama ${activeChat.parent} mengenai anaknya ${activeChat.student}.
            Gaya bahasa: Sangat santun, positif, edukatif, dan sering menggunakan emoji seperti 😊, 🙏, atau 🌟.
            Tujuan: Menenangkan hati orang tua dan memberikan update singkat. Maksimal 2-3 kalimat.`,
            temperature: 0.7,
          }
        });

        let teacherMsgId = Date.now() + 1;
        const newTeacherMsg: Message = {
          id: teacherMsgId,
          sender: 'teacher',
          text: '',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isStreaming: true
        };

        setChatHistory(prev => ({
          ...prev,
          [selectedChatId]: [...(prev[selectedChatId] || []), newTeacherMsg]
        }));

        let fullText = "";
        for await (const chunk of responseStream) {
          const chunkText = chunk.text || "";
          fullText += chunkText;
          setChatHistory(prev => ({
            ...prev,
            [selectedChatId]: prev[selectedChatId].map(msg => 
              msg.id === teacherMsgId ? { ...msg, text: fullText } : msg
            )
          }));
        }

        setChatHistory(prev => ({
          ...prev,
          [selectedChatId]: prev[selectedChatId].map(msg => 
            msg.id === teacherMsgId ? { ...msg, isStreaming: false } : msg
          )
        }));
      } catch (err) {
        console.error("Teacher AI Error:", err);
      } finally {
        setIsTyping(false);
      }
    }, 1500); 
  };

  return (
    <div className="h-[calc(100vh-140px)] flex gap-6 animate-in fade-in duration-500 overflow-hidden">
      {/* Sidebar */}
      <div className={`w-full md:w-80 lg:w-96 bg-white rounded-[3rem] border border-slate-100 shadow-sm flex flex-col overflow-hidden transition-all ${selectedChatId ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-8 border-b border-slate-50 bg-gradient-to-br from-white to-slate-50">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800">Ruang Diskusi Guru</h2>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><User size={20} /></div>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input type="text" placeholder="Cari guru..." className="w-full bg-white border-none rounded-2xl py-3.5 pl-12 pr-4 text-sm font-bold shadow-sm focus:ring-2" />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
           <div className="p-4 bg-blue-600 text-white rounded-[2rem] flex gap-4 cursor-pointer shadow-xl">
              <div className="relative shrink-0">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" className="w-12 h-12 rounded-2xl object-cover ring-2 ring-white" alt="" />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <div className="flex-1 min-w-0">
                 <h4 className="text-sm font-bold">Ibu Dewi Kartika</h4>
                 <p className="text-[10px] font-bold uppercase tracking-wider text-blue-100">Guru Kelas A</p>
                 <p className="text-xs truncate text-blue-50">Sedang Online</p>
              </div>
           </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={`flex-1 bg-white rounded-[3.5rem] border border-slate-100 shadow-sm flex flex-col overflow-hidden transition-all`}>
        {/* Chat Header */}
        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-4">
             <div className="relative">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" className="w-12 h-12 rounded-2xl object-cover ring-2 ring-slate-100" alt="" />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
             </div>
             <div>
               <h4 className="text-sm font-bold text-slate-800">Ibu Dewi Kartika, S.Pd</h4>
               <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Guru Utama • Online</p>
             </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-3 text-slate-400 hover:bg-slate-50 rounded-2xl"><Phone size={20} /></button>
            <button className="p-3 text-slate-400 hover:bg-slate-50 rounded-2xl"><MoreVertical size={20} /></button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/20">
          {(chatHistory[selectedChatId] || []).map((msg) => (
            <div key={msg.id} className={`flex flex-col gap-2 ${msg.sender === 'parent' ? 'items-end' : 'items-start'} animate-in slide-in-from-bottom-4 duration-300`}>
              <div className={`max-w-[80%] p-5 rounded-[2rem] shadow-sm text-sm font-medium leading-relaxed ${msg.sender === 'parent' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'}`}>
                {msg.text}
                {msg.isStreaming && <span className="inline-block w-2 h-4 bg-blue-400/50 animate-pulse ml-1 align-middle rounded-sm"></span>}
                <div className={`flex items-center gap-2 mt-3 ${msg.sender === 'parent' ? 'justify-end text-blue-100' : 'justify-start text-slate-400'}`}>
                  <span className="text-[10px] font-bold">{msg.time}</span>
                  {msg.sender === 'parent' && <CheckCheck size={14} />}
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && !chatHistory[selectedChatId]?.some(m => m.isStreaming) && (
            <div className="flex items-center gap-3 text-slate-400 animate-in fade-in duration-300">
               <div className="flex gap-1.5 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
               </div>
               <span className="text-[10px] font-bold uppercase tracking-widest text-blue-500/70">Ibu Guru sedang mengetik...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-6 bg-white border-t border-slate-50">
          <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-[2rem] border border-slate-100">
            <button className="p-3 text-slate-400"><Paperclip size={20} /></button>
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Tanya perkembangan Alya..." 
              className="flex-1 bg-transparent border-none py-3 px-2 text-sm font-bold text-slate-700 focus:ring-0"
              disabled={isTyping}
            />
            <button className="p-3 text-slate-300"><Smile size={20} /></button>
            <button 
              onClick={handleSend}
              disabled={!message.trim() || isTyping}
              className={`p-4 rounded-[1.5rem] shadow-xl transition-all active:scale-90 disabled:opacity-50 ${isTyping ? 'bg-slate-200 text-slate-400' : 'bg-blue-600 text-white shadow-blue-100 hover:bg-blue-700'}`}
            >
              {isTyping ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatView;
