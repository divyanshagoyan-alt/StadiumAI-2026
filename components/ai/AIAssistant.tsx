'use client';

import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Minimize2, Maximize2, Bot, RefreshCw, Mic, Globe } from 'lucide-react';
import { useAI } from '@/hooks/useAI';
import { SUGGESTED_PROMPTS, SUPPORTED_LANGUAGES } from '@/constants';
import { sanitizeInput } from '@/utils/formatters';
import ReactMarkdown from 'react-markdown';

interface AIAssistantProps {
  className?: string;
  defaultOpen?: boolean;
  role?: string;
}

export default function AIAssistant({ className = '', defaultOpen = false, role = 'fan' }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('en');
  const [showLangPicker, setShowLangPicker] = useState(false);
  const { messages, isLoading, sendMessage, clearMessages } = useAI();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, isMinimized]);

  const handleSend = async () => {
    const clean = sanitizeInput(input);
    if (!clean || isLoading) return;
    setInput('');
    await sendMessage(clean, language);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* ── Toggle Button ── */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Stadium Assistant"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 shadow-xl shadow-blue-500/30 flex items-center justify-center hover:shadow-2xl hover:shadow-blue-500/40 transition-shadow btn-glow focus-ring">
          <Bot className="w-6 h-6 text-white" aria-hidden="true" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-background animate-pulse" aria-label="AI online" />
        </motion.button>
      )}

      {/* ── Chat Panel ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] sm:w-[420px] rounded-2xl glass-card border border-white/10 overflow-hidden shadow-2xl"
            role="dialog"
            aria-label="StadiumAI Assistant"
            aria-modal="false">

            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-gradient-to-r from-blue-600/20 to-violet-600/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold">StadiumAI</p>
                  <p className="text-xs text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" aria-hidden="true" />
                    Online · Gemini 2.0
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {/* Language Picker */}
                <div className="relative">
                  <button
                    onClick={() => setShowLangPicker(p => !p)}
                    aria-label="Select language"
                    className="p-1.5 rounded-lg hover:bg-white/10 transition-colors focus-ring text-muted-foreground hover:text-foreground">
                    <Globe className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <AnimatePresence>
                    {showLangPicker && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                        className="absolute right-0 top-8 w-40 glass-card border border-white/10 rounded-xl p-2 z-10 max-h-48 overflow-y-auto"
                        role="listbox" aria-label="Language selection">
                        {SUPPORTED_LANGUAGES.map(lang => (
                          <button key={lang.code}
                            role="option" aria-selected={language === lang.code}
                            onClick={() => { setLanguage(lang.code); setShowLangPicker(false); }}
                            className={`w-full text-left px-3 py-1.5 text-xs rounded-lg flex items-center gap-2 transition-colors focus-ring ${language === lang.code ? 'bg-primary/20 text-primary' : 'hover:bg-accent text-muted-foreground'}`}>
                            <span aria-hidden="true">{lang.flag}</span> {lang.name}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <button onClick={clearMessages} aria-label="Clear conversation"
                  className="p-1.5 rounded-lg hover:bg-white/10 transition-colors focus-ring text-muted-foreground hover:text-foreground">
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                </button>
                <button onClick={() => setIsMinimized(p => !p)} aria-label={isMinimized ? 'Expand chat' : 'Minimize chat'}
                  className="p-1.5 rounded-lg hover:bg-white/10 transition-colors focus-ring text-muted-foreground hover:text-foreground">
                  {isMinimized ? <Maximize2 className="w-4 h-4" aria-hidden="true" /> : <Minimize2 className="w-4 h-4" aria-hidden="true" />}
                </button>
                <button onClick={() => setIsOpen(false)} aria-label="Close assistant"
                  className="p-1.5 rounded-lg hover:bg-white/10 transition-colors focus-ring text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <AnimatePresence>
              {!isMinimized && (
                <motion.div initial={{ height: 0 }} animate={{ height: 380 }} exit={{ height: 0 }} className="overflow-hidden">
                  {/* Chat scroll area */}
                  <div className="h-[380px] overflow-y-auto p-4 space-y-3" role="log" aria-label="Conversation" aria-live="polite">
                    {messages.map(msg => (
                      <motion.div key={msg.id}
                        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.isLoading ? (
                          <div className="chat-bubble-assistant flex items-center gap-1.5" aria-label="AI is thinking">
                            <span className="typing-dot" aria-hidden="true" />
                            <span className="typing-dot" aria-hidden="true" />
                            <span className="typing-dot" aria-hidden="true" />
                          </div>
                        ) : (
                          <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-assistant prose prose-sm prose-invert max-w-none'}>
                            {msg.role === 'assistant' ? (
                              <ReactMarkdown>{msg.content}</ReactMarkdown>
                            ) : msg.content}
                          </div>
                        )}
                      </motion.div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Suggested prompts — shown only on first message */}
                  {messages.length <= 1 && (
                    <div className="px-4 pb-2 flex flex-wrap gap-1.5" role="group" aria-label="Suggested questions">
                      {SUGGESTED_PROMPTS.slice(0, 3).map(prompt => (
                        <button key={prompt}
                          onClick={() => { setInput(prompt); inputRef.current?.focus(); }}
                          className="text-xs px-2.5 py-1 rounded-full bg-accent border border-white/10 hover:border-primary/30 hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all focus-ring">
                          {prompt}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Input */}
                  <div className="px-4 pb-4 pt-2 border-t border-white/5">
                    <div className="flex items-end gap-2">
                      <textarea
                        ref={inputRef}
                        value={input}
                        onChange={e => setInput(e.target.value.slice(0, 500))}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask me anything about the stadium…"
                        aria-label="Message to AI assistant"
                        rows={1}
                        className="flex-1 resize-none bg-accent border border-white/10 rounded-xl px-3 py-2.5 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all min-h-[42px] max-h-[120px]"
                        style={{ height: 'auto' }}
                        onInput={e => {
                          const t = e.target as HTMLTextAreaElement;
                          t.style.height = 'auto';
                          t.style.height = Math.min(t.scrollHeight, 120) + 'px';
                        }}
                      />
                      <button
                        onClick={handleSend}
                        disabled={!input.trim() || isLoading}
                        aria-label="Send message"
                        className="w-10 h-10 rounded-xl bg-primary disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center hover:bg-primary/90 transition-all focus-ring shrink-0 btn-glow">
                        <Send className="w-4 h-4 text-primary-foreground" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground/50 mt-1.5 text-center">
                      Powered by Google Gemini · 10+ languages
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
