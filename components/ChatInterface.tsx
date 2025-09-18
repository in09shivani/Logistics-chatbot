
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChatMessage, Sender } from '../types';
import { sendMessageToBot } from '../services/geminiService';
import Message from './Message';
import UserInput from './UserInput';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: "Hello! I'm LogiBot, your logistics assistant. How can I help you with your shipments or supply chain questions today?",
      sender: Sender.Bot,
    },
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = (): void => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = useCallback(async (inputText: string) => {
    if (!inputText.trim()) return;

    const newUserMessage: ChatMessage = {
      id: Date.now(),
      text: inputText,
      sender: Sender.User,
    };
    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    setIsLoading(true);

    try {
      const botResponseText = await sendMessageToBot(inputText);
      const newBotMessage: ChatMessage = {
        id: Date.now() + 1,
        text: botResponseText,
        sender: Sender.Bot,
      };
      setMessages((prevMessages) => [...prevMessages, newBotMessage]);
    } catch (error) {
        console.error("Failed to get bot response:", error);
        const errorMessage: ChatMessage = {
            id: Date.now() + 1,
            text: "Sorry, I encountered an error. Please try again.",
            sender: Sender.Bot
        };
        setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto w-full bg-white rounded-lg shadow-xl overflow-hidden">
      <div className="flex-grow p-6 overflow-y-auto space-y-6">
        {messages.map((msg) => (
          <Message key={msg.id} message={msg} />
        ))}
        {isLoading && (
          <div className="flex items-center space-x-2 animate-pulse">
            <div className="flex-shrink-0 bg-gray-200 rounded-full h-10 w-10"></div>
            <div className="flex items-center space-x-1">
                <div className="h-2 w-2 bg-gray-400 rounded-full"></div>
                <div className="h-2 w-2 bg-gray-400 rounded-full animation-delay-200"></div>
                <div className="h-2 w-2 bg-gray-400 rounded-full animation-delay-400"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <UserInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatInterface;
