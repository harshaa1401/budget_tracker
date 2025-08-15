import React, { useState, useRef, useEffect } from 'react';
import { Transaction, ChatMessage } from '../types';
import { getBudgetAdvice } from '../services/geminiService';
import { PaperAirplaneIcon, SparklesIcon } from './icons/Icons';

interface BudgetHelperProps {
  transactions: Transaction[];
}

const BudgetHelper: React.FC<BudgetHelperProps> = ({ transactions }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || loading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const modelResponse = await getBudgetAdvice(input, transactions);
      const modelMessage: ChatMessage = { role: 'model', text: modelResponse };
      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      console.error('Error fetching budget advice:', error);
      const errorMessage: ChatMessage = { role: 'model', text: 'Sorry, I had trouble connecting. Please try again.' };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[28rem]">
      <div className="flex-grow overflow-y-auto pr-2 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-slate-400 p-4">
            <SparklesIcon className="mx-auto h-12 w-12 text-cyan-400/50" />
            <p className="mt-2">Ask me anything about your budget!</p>
            <p className="text-xs text-slate-500">e.g., "Where am I spending the most?" or "Suggest ways to save on food."</p>
          </div>
        )}
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md lg:max-w-xs xl:max-w-md rounded-lg px-4 py-2 ${msg.role === 'user' ? 'bg-cyan-600 text-white' : 'bg-slate-700'}`}>
                <p className="whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
         {loading && (
          <div className="flex justify-start">
             <div className="max-w-xs rounded-lg px-4 py-2 bg-slate-700">
                <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="mt-4 flex items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask for budget advice..."
          className="flex-grow bg-slate-700 border border-slate-600 rounded-l-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
          disabled={loading}
        />
        <button onClick={handleSend} disabled={loading} className="bg-cyan-600 hover:bg-cyan-500 text-white p-2 rounded-r-md disabled:bg-slate-600">
          <PaperAirplaneIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default BudgetHelper;