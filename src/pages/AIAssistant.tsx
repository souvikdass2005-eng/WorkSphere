import { Bot, Send, User, Loader2 } from 'lucide-react';
import React, { useState, useRef, useEffect } from 'react';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: "Hello Admin! I'm your WorkSphere AI assistant. I can help you with:\n\n* Summarizing attendance patterns\n* Drafting company announcements\n* Explaining HR policies\n* Finding employee records\n\nHow can I assist you today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          history: messages.map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            text: m.text
          }))
        })
      });

      if (!response.ok) throw new Error('Failed to fetch response');
      
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', text: data.response }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        text: 'Sorry, I encountered an error. Please try again.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-6rem)] md:h-[calc(100vh-8rem)] w-full max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-on-surface flex items-center gap-2">
            <Bot className="w-8 h-8 text-primary" />
            AI HR Assistant
          </h1>
          <p className="font-body-md text-on-surface-variant mt-1">Ask questions about policies, employee data, or generate reports</p>
        </div>
      </div>

      <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm flex flex-col overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                msg.role === 'assistant' ? 'bg-primary' : 'bg-tertiary-container'
              }`}>
                {msg.role === 'assistant' ? (
                  <Bot className="w-5 h-5 text-on-primary" />
                ) : (
                  <User className="w-5 h-5 text-on-tertiary-container" />
                )}
              </div>
              <div className={`rounded-2xl p-4 max-w-[80%] ${
                msg.role === 'assistant' 
                  ? 'bg-surface-container-low border border-outline-variant rounded-tl-sm' 
                  : 'bg-primary text-on-primary rounded-tr-sm'
              }`}>
                <div className={`font-body-md ${msg.role === 'assistant' ? 'text-on-surface' : ''} whitespace-pre-wrap`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 mt-1">
                <Bot className="w-5 h-5 text-on-primary" />
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-2xl rounded-tl-sm p-4">
                <Loader2 className="w-5 h-5 text-primary animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-outline-variant bg-surface">
          <div className="flex items-center gap-2 bg-surface-container-low border border-outline-variant rounded-full p-1 pl-4 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
            <input 
              type="text" 
              placeholder="Ask anything..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none outline-none font-body-md text-on-surface py-2"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-primary hover:bg-primary-fixed-dim disabled:opacity-50 transition-colors text-on-primary p-2 rounded-full flex items-center justify-center"
            >
              <Send className="w-5 h-5 -ml-0.5 mt-0.5" />
            </button>
          </div>
          <p className="text-center font-label-sm text-on-surface-variant mt-2">AI can make mistakes. Verify important information.</p>
        </div>
      </div>
    </div>
  );
}
