import { useState } from 'react';
import { Send, Search, User as UserIcon } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockConversations, mockMessages, mockCurrentUser } from '../data/mockData';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function Chat() {
  const [selectedConversation, setSelectedConversation] = useState(mockConversations[0]);
  const [messageText, setMessageText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const messages = mockMessages.filter(
    m =>
      (m.senderId === selectedConversation.participants[0] ||
        m.senderId === selectedConversation.participants[1]) &&
      (m.receiverId === selectedConversation.participants[0] ||
        m.receiverId === selectedConversation.participants[1])
  );

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    
    // In a real app, this would send the message
    console.log('Sending message:', messageText);
    setMessageText('');
  };

  return (
    <div className="h-[calc(100vh-4rem)] bg-gray-50">
      <div className="max-w-7xl mx-auto h-full flex">
        {/* Conversations List */}
        <div className="w-full md:w-80 lg:w-96 bg-white border-r flex flex-col">
          <div className="p-4 border-b">
            <h2 className="text-xl font-semibold mb-3">Mensagens</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar conversas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {mockConversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation)}
                className={`w-full p-4 border-b hover:bg-gray-50 transition-colors text-left ${
                  selectedConversation.id === conversation.id ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-blue-600 text-white">
                      {conversation.room?.ownerName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold truncate">{conversation.room?.ownerName}</h3>
                      <span className="text-xs text-gray-500 shrink-0">
                        {format(conversation.lastMessage.timestamp, 'HH:mm')}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 truncate mb-1">
                      {conversation.room?.name}
                    </p>
                    <p className="text-sm text-gray-500 truncate">
                      {conversation.lastMessage.content}
                    </p>
                    {!conversation.lastMessage.read && 
                     conversation.lastMessage.receiverId === mockCurrentUser.id && (
                      <Badge className="mt-1 bg-blue-600 text-xs">Nova</Badge>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 hidden md:flex flex-col bg-white">
          {/* Chat Header */}
          <div className="p-4 border-b flex items-center gap-3">
            <Avatar>
              <AvatarFallback className="bg-blue-600 text-white">
                {selectedConversation.room?.ownerName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="font-semibold">{selectedConversation.room?.ownerName}</h3>
              <p className="text-sm text-gray-600">{selectedConversation.room?.name}</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => {
              const isCurrentUser = message.senderId === mockCurrentUser.id;
              
              return (
                <div
                  key={message.id}
                  className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-md px-4 py-2 rounded-2xl ${
                      isCurrentUser
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p
                      className={`text-xs mt-1 ${
                        isCurrentUser ? 'text-blue-100' : 'text-gray-500'
                      }`}
                    >
                      {format(message.timestamp, "HH:mm", { locale: ptBR })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t">
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <Input
                placeholder="Digite sua mensagem..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" className="gap-2">
                <Send className="w-4 h-4" />
                Enviar
              </Button>
            </form>
          </div>
        </div>

        {/* Mobile: No conversation selected */}
        {!selectedConversation && (
          <div className="flex-1 md:hidden flex items-center justify-center bg-gray-100">
            <p className="text-gray-500">Selecione uma conversa</p>
          </div>
        )}
      </div>
    </div>
  );
}
