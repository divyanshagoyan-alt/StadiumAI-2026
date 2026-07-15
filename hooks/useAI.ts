'use client';

import { useState, useCallback, useRef } from 'react';
import { sendChatMessage } from '@/lib/gemini';
import type { ChatMessage } from '@/types';
import { v4 as uuidv4 } from 'uuid';

export function useAI() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "👋 Hi! I'm **StadiumAI**, your intelligent match-day assistant. I can help with navigation, food, transport, accessibility, emergencies, and more. What can I help you with today?",
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(async (content: string, language = 'en') => {
    if (!content.trim() || isLoading) return;

    setError(null);

    // Add user message immediately
    const userMsg: ChatMessage = {
      id: uuidv4(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
      language,
    };

    // Add loading placeholder for assistant
    const loadingId = uuidv4();
    const loadingMsg: ChatMessage = {
      id: loadingId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isLoading: true,
    };

    setMessages(prev => [...prev, userMsg, loadingMsg]);
    setIsLoading(true);

    try {
      abortRef.current = new AbortController();

      const response = await sendChatMessage(content, messages, { language });

      const assistantMsg: ChatMessage = {
        id: loadingId,
        role: 'assistant',
        content: response.content,
        timestamp: new Date(),
        functionCall: response.functionCall,
        isLoading: false,
      };

      // Replace loading message with real response
      setMessages(prev => prev.map(m => m.id === loadingId ? assistantMsg : m));
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: loadingId,
        role: 'assistant',
        content: "⚠️ I'm having trouble connecting right now. Please try again, or contact stadium staff for immediate assistance.",
        timestamp: new Date(),
        isLoading: false,
      };
      setMessages(prev => prev.map(m => m.id === loadingId ? errorMsg : m));
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading]);

  const clearMessages = useCallback(() => {
    setMessages([{
      id: 'welcome',
      role: 'assistant',
      content: "👋 Hi! I'm **StadiumAI**, your intelligent match-day assistant. What can I help you with today?",
      timestamp: new Date(),
    }]);
    setError(null);
  }, []);

  return { messages, isLoading, error, sendMessage, clearMessages };
}
