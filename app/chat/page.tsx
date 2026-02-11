'use client';

import { useState, useEffect, useRef } from 'react';
import { Send, Paperclip, Smile, Phone, Video, MoreVertical, Search, UserCheck, Sparkles, Zap, Users, Clock, Bot, Brain, Cpu, Wifi, MessageCircle } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'other';
  senderRole: 'admin' | 'member' | 'staff' | 'manager';
  senderName: string;
  senderAvatar: string;
  timestamp: Date;
  status?: 'sent' | 'delivered' | 'read';
  reactions?: string[];
  typing?: boolean;
}

interface ChatRoom {
  id: string;
  name: string;
  avatar: string;
  description: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  isOnline: boolean;
  role: 'admin' | 'member' | 'staff' | 'manager';
  color: string;
}

export default function ChatPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([
    {
      id: '1',
      name: 'Admin SiPinjam',
      avatar: 'A',
      description: 'Administrator sistem',
      lastMessage: 'Halo, ada yang bisa dibantu?',
      timestamp: '10:30',
      unread: 2,
      isOnline: true,
      role: 'admin',
      color: 'from-red-600 to-red-500'
    },
    {
      id: '2',
      name: 'John Doe',
      avatar: 'J',
      description: 'Member aktif',
      lastMessage: 'Peminjaman alat sudah disetujui',
      timestamp: 'Kemarin',
      unread: 0,
      isOnline: false,
      role: 'member',
      color: 'from-blue-600 to-blue-500'
    },
    {
      id: '3',
      name: 'Sarah Staff',
      avatar: 'S',
      description: 'Staff teknis',
      lastMessage: 'Terima kasih atas feedbacknya',
      timestamp: '2 hari lalu',
      unread: 0,
      isOnline: true,
      role: 'staff',
      color: 'from-green-600 to-green-500'
    },
    {
      id: '4',
      name: 'Manager Proyek',
      avatar: 'M',
      description: 'Manager operasional',
      lastMessage: 'Meeting peminjaman besok ya',
      timestamp: '3 hari lalu',
      unread: 1,
      isOnline: true,
      role: 'manager',
      color: 'from-purple-600 to-purple-500'
    }
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: '👋 Selamat datang di SiPinjam Chat!',
      sender: 'other',
      senderRole: 'admin',
      senderName: 'Admin SiPinjam',
      senderAvatar: 'A',
      timestamp: new Date(Date.now() - 3600000),
      status: 'read',
      reactions: ['👋']
    },
    {
      id: '2',
      text: 'Saya admin SiPinjam, siap membantu Anda dengan peminjaman alat dan pertanyaan lainnya. Ada yang bisa saya bantu hari ini? 🚀',
      sender: 'other',
      senderRole: 'admin',
      senderName: 'Admin SiPinjam',
      senderAvatar: 'A',
      timestamp: new Date(Date.now() - 3000000),
      status: 'read'
    }
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: message,
        sender: 'user',
        senderRole: 'member',
        senderName: 'You',
        senderAvatar: 'Y',
        timestamp: new Date(),
        status: 'sent'
      };
      
      setMessages(prev => [...prev, newMessage]);
      setMessage('');
      setIsTyping(true);
      
      // Simulate other user response
      setTimeout(() => {
        const responses = [
          '💡 Baik, saya akan bantu Anda dengan itu!',
          '⚡ Segera saya proses permintaan Anda ya!',
          '🎯 Terima kasih informasinya, saya akan segera tindak lanjuti.',
          '✨ Saya mengerti. Mari kita selesaikan bersama!'
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        const otherResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: randomResponse,
          sender: 'other',
          senderRole: selectedRoomData?.role || 'admin',
          senderName: selectedRoomData?.name || 'Admin',
          senderAvatar: selectedRoomData?.avatar || 'A',
          timestamp: new Date(),
          status: 'delivered',
          reactions: ['👍']
        };
        
        setMessages(prev => [...prev, otherResponse]);
        setIsTyping(false);
      }, 2000);
    }
  };

  const filteredRooms = chatRooms.filter(room =>
    room.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedRoomData = chatRooms.find(room => room.id === selectedRoom);

  return (
    <div className="flex h-screen dark:bg-gradient-to-br dark:from-slate-900 dark:via-indigo-900 dark:to-slate-900 bg-gradient-to-br from-white via-blue-50 to-indigo-50">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* Chat Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Chat Rooms List */}
          <div className="w-full md:w-80 lg:w-96 border-r dark:border-indigo-800/30 border-gray-200/50 flex flex-col dark:bg-slate-900/40 bg-white/30 backdrop-blur-sm">
            {/* Search Bar */}
            <div className="p-6 dark:bg-slate-900/60 bg-white/50 backdrop-blur-md border-b dark:border-indigo-800/30 border-gray-200/50">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 dark:text-indigo-400 text-gray-600" />
                <input
                  type="text"
                  placeholder="Cari percakapan..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 dark:bg-slate-800/50 dark:text-white dark:border-indigo-700/50 bg-white/70 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent backdrop-blur-sm"
                />
              </div>
            </div>

            {/* Chat Rooms List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {filteredRooms.map((room) => (
                <div
                  key={room.id}
                  onClick={() => setSelectedRoom(room.id)}
                  className={`group relative p-4 dark:bg-slate-800/50 bg-white/60 backdrop-blur-sm rounded-2xl cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02] ${
                    selectedRoom === room.id 
                      ? 'ring-2 ring-indigo-500/50 shadow-lg dark:bg-slate-800/70 bg-white/80' 
                      : 'hover:dark:bg-slate-800/60 hover:bg-white/70'
                  }`}
                >
                  {/* Role Status */}
                  <div className="absolute top-2 right-2 flex items-center gap-1">
                    <Wifi className="h-3 w-3 text-green-500 animate-pulse" />
                    <UserCheck className="h-3 w-3 text-indigo-500" />
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <div className={`w-12 h-12 bg-gradient-to-r ${room.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                        <span className="text-white font-bold text-lg">
                          {room.avatar}
                        </span>
                      </div>
                      {room.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 dark:border-slate-950 border-white shadow-lg animate-pulse"></div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="dark:text-white text-gray-900 font-semibold text-sm flex items-center gap-1">
                          {room.name}
                          <Users className="h-3 w-3 text-indigo-500" />
                        </h3>
                      </div>
                      
                      <p className="dark:text-indigo-200 text-gray-600 text-xs mb-2">
                        {room.description}
                      </p>
                      
                      {/* Role Badge */}
                      <div className="flex items-center justify-between">
                        <span className={`inline-block px-2 py-1 text-xs rounded-full bg-gradient-to-r ${room.color} text-white/80`}>
                          {room.role.toUpperCase()}
                        </span>
                        <span className="text-xs dark:text-indigo-300 text-gray-500">
                          {room.timestamp}
                        </span>
                      </div>
                      
                      {room.unread > 0 && (
                        <div className="mt-2">
                          <span className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center shadow-lg animate-pulse">
                            {room.unread}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col dark:bg-slate-900/30 bg-white/20 backdrop-blur-sm">
            {selectedRoom ? (
              <>
                {/* Chat Header */}
                <div className="dark:bg-slate-900/70 bg-white/60 backdrop-blur-md border-b dark:border-indigo-800/30 border-gray-200/50 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className={`w-10 h-10 bg-gradient-to-r ${selectedRoomData?.color || 'from-blue-500 to-cyan-500'} rounded-xl flex items-center justify-center shadow-lg`}>
                          <span className="text-white font-bold">
                            {selectedRoomData?.avatar}
                          </span>
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 dark:border-slate-900 border-white shadow-lg animate-pulse"></div>
                      </div>
                      <div>
                        <h2 className="dark:text-white text-gray-900 font-semibold flex items-center gap-2">
                          {selectedRoomData?.name}
                          <UserCheck className="h-4 w-4 text-indigo-500 animate-pulse" />
                        </h2>
                        <p className="dark:text-indigo-400 text-gray-500 text-sm flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {selectedRoomData?.role.toUpperCase()} • {selectedRoomData?.isOnline ? '🟢 Online' : '🔴 Offline'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button className="p-2 dark:hover:bg-slate-800/50 hover:bg-blue-100/50 rounded-xl transition-all duration-200 hover:scale-110">
                        <MessageCircle className="h-5 w-5 dark:text-indigo-400 text-indigo-600" />
                      </button>
                      <button className="p-2 dark:hover:bg-slate-800/50 hover:bg-blue-100/50 rounded-xl transition-all duration-200 hover:scale-110">
                        <MoreVertical className="h-5 w-5 dark:text-indigo-400 text-indigo-600" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((msg, index) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} group`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-lg transition-all duration-300 hover:scale-[1.02] ${
                          msg.sender === 'user'
                            ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-br-sm'
                            : 'dark:bg-slate-800/80 bg-white/80 dark:text-white text-gray-900 rounded-bl-sm backdrop-blur-sm border dark:border-indigo-700/30 border-indigo-200/30'
                        }`}
                      >
                        {msg.sender === 'other' && (
                          <div className="flex items-center gap-2 mb-2">
                            <div className={`w-6 h-6 bg-gradient-to-r ${selectedRoomData?.color || 'from-blue-500 to-cyan-500'} rounded-full flex items-center justify-center`}>
                              <span className="text-white text-xs font-bold">
                                {msg.senderAvatar}
                              </span>
                            </div>
                            <span className="text-xs dark:text-indigo-400 text-indigo-600 font-medium">
                              {msg.senderName} • {msg.senderRole.toUpperCase()}
                            </span>
                          </div>
                        )}
                        
                        <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
                        
                        {/* Reactions */}
                        {msg.reactions && msg.reactions.length > 0 && (
                          <div className="flex gap-1 mt-2">
                            {msg.reactions.map((reaction, idx) => (
                              <span key={idx} className="text-xs animate-bounce">
                                {reaction}
                              </span>
                            ))}
                          </div>
                        )}
                        
                        <p className={`text-xs mt-2 opacity-70 ${
                          msg.sender === 'user' ? 'text-indigo-100' : 'dark:text-indigo-400 text-indigo-600'
                        }`}>
                          {msg.timestamp.toLocaleTimeString('id-ID', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                  
                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="dark:bg-slate-800/80 bg-white/80 backdrop-blur-sm rounded-2xl rounded-bl-sm px-4 py-3 shadow-lg border dark:border-indigo-700/30 border-indigo-200/30">
                        <div className="flex items-center gap-2">
                          <div className={`w-6 h-6 bg-gradient-to-r ${selectedRoomData?.color || 'from-blue-500 to-cyan-500'} rounded-full flex items-center justify-center`}>
                            <span className="text-white text-xs font-bold">
                              {selectedRoomData?.avatar || 'A'}
                            </span>
                          </div>
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-100"></div>
                            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-200"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="dark:bg-slate-900/70 bg-white/60 backdrop-blur-md border-t dark:border-indigo-800/30 border-gray-200/50 p-6">
                  <div className="flex items-center gap-3">
                    <button className="p-3 dark:hover:bg-slate-800/50 hover:bg-blue-100/50 rounded-xl transition-all duration-200 hover:scale-110">
                      <Paperclip className="h-5 w-5 dark:text-indigo-400 text-indigo-600" />
                    </button>
                    <button className="p-3 dark:hover:bg-slate-800/50 hover:bg-blue-100/50 rounded-xl transition-all duration-200 hover:scale-110">
                      <Smile className="h-5 w-5 dark:text-indigo-400 text-indigo-600" />
                    </button>
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        placeholder="Ketik pesan..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        className="w-full px-4 py-3 dark:bg-slate-800/50 dark:text-white dark:border-indigo-700/50 bg-white/70 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent backdrop-blur-sm pr-12"
                        disabled={isTyping}
                      />
                      <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                        {isTyping ? (
                          <div className="flex gap-1">
                            <div className="w-1 h-1 bg-indigo-500 rounded-full animate-pulse"></div>
                            <div className="w-1 h-1 bg-indigo-500 rounded-full animate-pulse delay-100"></div>
                            <div className="w-1 h-1 bg-indigo-500 rounded-full animate-pulse delay-200"></div>
                          </div>
                        ) : (
                          <Sparkles className="h-4 w-4 text-indigo-500 animate-pulse" />
                        )}
                      </div>
                    </div>
                    <button
                      onClick={sendMessage}
                      disabled={isTyping || !message.trim()}
                      className="p-3 bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-xl transition-all duration-200 hover:scale-110 shadow-lg hover:shadow-xl disabled:scale-100"
                    >
                      <Send className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              /* Empty State */
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 dark:bg-slate-800/50 bg-white/60 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl backdrop-blur-sm">
                    <Users className="h-12 w-12 text-indigo-500 animate-pulse" />
                  </div>
                  <h3 className="dark:text-white text-gray-900 text-xl font-bold mb-3">
                    👥 SiPinjam Chat
                  </h3>
                  <p className="dark:text-indigo-400 text-gray-600 mb-4">
                    Pilih percakapan untuk memulai chat dengan tim SiPinjam!
                  </p>
                  <div className="flex justify-center gap-2">
                    <span className="text-2xl animate-bounce">💬</span>
                    <span className="text-2xl animate-bounce delay-100">�</span>
                    <span className="text-2xl animate-bounce delay-200">✨</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
