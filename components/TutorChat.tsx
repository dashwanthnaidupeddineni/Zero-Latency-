import React, { useState, useEffect, useRef } from 'react';
import { Chat } from '@google/genai';
import { ChatMessage } from '../types';
import { createTutorChatSession } from '../services/geminiService';
import { Send, Bot, X, Loader2, Code2, Play } from 'lucide-react';

interface TutorChatProps {
  courseTitle: string;
  currentTopic: string;
  isOpen: boolean;
  onClose: () => void;
  onRunCode?: (code: string, language: string) => void;
}

export const TutorChat: React.FC<TutorChatProps> = ({ courseTitle, currentTopic, isOpen, onClose, onRunCode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Chat Session when topic changes or on mount
  useEffect(() => {
    chatSessionRef.current = createTutorChatSession(courseTitle, currentTopic);
    setMessages([{
      id: 'welcome',
      role: 'model',
      text: `Hello! I'm your AI Tutor for "${courseTitle}". I see you're studying "${currentTopic}". How can I help you clear your doubts?`,
      timestamp: new Date()
    }]);
  }, [courseTitle, currentTopic]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (overrideText?: string) => {
    const textToSend = overrideText || inputValue;
    if (!textToSend.trim() || !chatSessionRef.current) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const result = await chatSessionRef.current.sendMessage({ message: userMsg.text });
      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: result.text || "I'm sorry, I couldn't generate a response.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error("Chat Error", error);
    } finally {
      setIsTyping(false);
    }
  };

  const requestExplanationCode = () => {
    handleSend(`Can you provide a code example for the concept we are discussing? Please include comments explaining it.`);
  };

  // Helper to render text with markdown code blocks
  const renderMessageContent = (text: string) => {
    // Regex to split by ```language ... ```
    // Captures language (group 1) and code (group 2)
    const parts = text.split(/```(\w*)\n?([\s\S]*?)```/g);

    return parts.map((part, index) => {
        if (index % 3 === 0) {
            // Regular text
            if (!part.trim()) return null;
            return <p key={index} className="whitespace-pre-wrap leading-relaxed mb-2">{part.trim()}</p>;
        } else if (index % 3 === 1) {
            // Language string, skip (handled in next block)
            return null;
        } else if (index % 3 === 2) {
            // Code block
            const lang = parts[index - 1] || 'code';
            const code = part.trim();
            return (
                <div key={index} className="my-3 bg-slate-900 rounded-lg overflow-hidden border border-slate-700">
                    <div className="flex justify-between items-center px-3 py-1.5 bg-slate-800 border-b border-slate-700">
                        <span className="text-xs font-mono text-slate-400 uppercase">{lang}</span>
                        {onRunCode && (
                            <button 
                                onClick={() => onRunCode(code, lang)}
                                className="flex items-center gap-1 text-xs bg-green-600 hover:bg-green-500 text-white px-2 py-1 rounded transition-colors"
                            >
                                <Play size={10} fill="currentColor" /> Run
                            </button>
                        )}
                    </div>
                    <pre className="p-3 overflow-x-auto text-xs font-mono text-blue-100 bg-slate-900/50">
                        <code>{code}</code>
                    </pre>
                </div>
            );
        }
        return null;
    });
  };

  if (!isOpen) return null;

  return (
    <div className="absolute md:relative z-20 top-0 right-0 h-full w-full md:w-96 bg-white shadow-2xl border-l border-slate-200 flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="p-4 bg-teal-600 text-white flex justify-between items-center shadow-md">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-white/20 rounded-full">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-bold">AI Tutor</h3>
            <p className="text-xs text-teal-100 opacity-90">Online • Multilingual</p>
          </div>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] rounded-2xl shadow-sm overflow-hidden ${
              msg.role === 'user' 
                ? 'bg-teal-600 text-white rounded-br-none' 
                : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
            }`}>
              <div className="px-4 py-3">
                 {renderMessageContent(msg.text)}
              </div>
              <div className={`px-4 py-1 text-[10px] text-right bg-black/5 ${msg.role === 'user' ? 'text-teal-100' : 'text-slate-400'}`}>
                {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm flex items-center gap-2">
              <Loader2 size={14} className="animate-spin text-teal-600" />
              <span className="text-xs text-slate-500">Thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-slate-200">
        <div className="flex items-center gap-2 bg-slate-100 rounded-full px-4 py-2 border border-slate-200 focus-within:ring-2 focus-within:ring-teal-500 focus-within:border-transparent transition-all">
          
          <button 
             onClick={requestExplanationCode}
             className="p-1.5 text-teal-600 hover:bg-teal-100 rounded-full transition-colors"
             title="Generate Code Example"
          >
             <Code2 size={18} />
          </button>

          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask a doubt..."
            className="flex-1 bg-transparent outline-none text-sm text-slate-900 placeholder:text-slate-500"
          />
          <button 
            onClick={() => handleSend()}
            disabled={!inputValue.trim() || isTyping}
            className="p-2 bg-teal-600 text-white rounded-full hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
