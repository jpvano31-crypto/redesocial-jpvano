
import React, { useState } from 'react';
import { ArrowLeft, Search, Camera, Edit, Send, Image as ImageIcon, Mic } from 'lucide-react';
import { MOCK_USERS } from '../constants';
import { Message } from '../types';

interface DMViewProps {
  onBack: () => void;
  messages: Record<string, Message[]>;
  onSendMessage: (recipientId: string, text: string) => void;
}

const DMView: React.FC<DMViewProps> = ({ onBack, messages, onSendMessage }) => {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');

  const chats = MOCK_USERS.filter(u => u.id !== 'admin').map(u => ({
    id: u.id,
    user: u,
    lastMsg: messages[u.id]?.[0]?.text || 'Sem mensagens recentes.',
    time: messages[u.id]?.[0]?.timestamp || '',
    isUnread: false
  }));

  const handleSend = () => {
    if (!messageText.trim() || !selectedChatId) return;
    onSendMessage(selectedChatId, messageText);
    setMessageText('');
  };

  if (selectedChatId) {
    const chatUser = MOCK_USERS.find(u => u.id === selectedChatId)!;
    const chatHistory = messages[selectedChatId] || [];

    return (
      <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
        <header className="px-4 py-5 border-b-2 border-black flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center space-x-4">
            <button onClick={() => setSelectedChatId(null)}><ArrowLeft className="w-6 h-6" /></button>
            <div className="flex items-center space-x-3">
              <img src={chatUser.avatar} className="w-8 h-8 rounded-full" />
              <div>
                <p className="text-[10px] font-black uppercase">{chatUser.displayName}</p>
                <p className="text-[8px] font-bold uppercase text-green-600">Ativo agora</p>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 flex flex-col-reverse no-scrollbar">
          {chatHistory.map((msg) => (
            <div 
              key={msg.id} 
              className={`max-w-[80%] p-4 text-[11px] font-bold uppercase tracking-wider ${msg.senderId === 'admin' ? 'self-end bg-black text-white' : 'self-start bg-gray-100 text-black border border-black'}`}
            >
              {msg.text}
            </div>
          ))}
          
          {chatHistory.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full opacity-20 py-20">
              <Send className="w-12 h-12 mb-4" />
              <p className="text-[10px] font-black uppercase">Comece a conversar</p>
            </div>
          )}
        </div>

        <div className="p-4 border-t-2 border-black bg-white flex items-center space-x-4 pb-10">
          <div className="bg-black p-2 rounded-full text-white cursor-pointer"><Camera className="w-5 h-5" /></div>
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="MENSAGEM..." 
              className="w-full bg-white border-2 border-black p-3 pr-12 text-[10px] font-black uppercase outline-none"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} className="absolute right-3 top-1/2 -translate-y-1/2">
              <Send className={`w-5 h-5 ${messageText.trim() ? 'text-black' : 'text-gray-300'}`} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
      <header className="px-6 py-5 border-b-2 border-black flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={onBack}><ArrowLeft className="w-6 h-6" /></button>
          <h2 className="text-xs font-black uppercase tracking-[0.2em]">Mensagens</h2>
        </div>
        <button><Edit className="w-6 h-6" /></button>
      </header>

      <div className="px-6 py-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="PESQUISAR CONVERSA..." 
            className="w-full bg-gray-50 border-2 border-black p-3 pl-10 text-[10px] font-black uppercase outline-none"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="p-6 space-y-8">
          {chats.map(chat => (
            <div key={chat.id} onClick={() => setSelectedChatId(chat.id)} className="flex items-center justify-between cursor-pointer active:opacity-50 transition-opacity">
              <div className="flex items-center space-x-4">
                <img src={chat.user.avatar} className="w-14 h-14 rounded-full border border-black p-[2px]" />
                <div>
                  <p className="text-[10px] font-black uppercase">{chat.user.displayName}</p>
                  <p className="text-[9px] font-bold uppercase mt-1 text-gray-400 truncate w-40">{chat.lastMsg}</p>
                </div>
              </div>
              <span className="text-[8px] font-black text-gray-300 uppercase">{chat.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DMView;
