'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic, MicOff, Send, X, Bot, Globe, Volume2, VolumeX,
  Sparkles, ArrowRight, Loader2
} from 'lucide-react';
import {
  type IndianLangCode, type ChatMessage, type PageContext,
  INDIAN_LANGUAGES, getPageContext, generateAIResponse,
  setupSpeechRecognition, speakResponse, detectLanguageFromText,
  getLanguageName,
} from '@/lib/voiceAI';
import { usePathname } from 'next/navigation';

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';
let msgIdCounter = 0;
function nextId() { return ++msgIdCounter; }

interface MessageWithId extends ChatMessage {
  _id: number;
}

export default function VoiceAI() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<MessageWithId[]>([
    {
      _id: nextId(),
      role: 'assistant',
      content: 'Namaste! Main aapka InfoTech voice assistant hoon. Main kisi bhi Indian bhasha mein baat kar sakta hoon. Boliye, aapko kya chahiye?',
    },
    {
      _id: nextId(),
      role: 'assistant',
      content: 'Hello! I\'m your InfoTech voice assistant. I speak Hindi, English, Tamil, Telugu, Bengali & more. Just speak or type what you need!',
    },
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<IndianLangCode | 'auto'>('auto');
  const [detectedLanguage, setDetectedLanguage] = useState<IndianLangCode | undefined>();
  const [speechSupported, setSpeechSupported] = useState(false);
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [pageContext, setPageContext] = useState<PageContext>({ path: '/', title: 'Home', description: '', category: 'home' });
  const [voiceWave, setVoiceWave] = useState(false);
  const [speakingMsgIndex, setSpeakingMsgIndex] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<ReturnType<typeof setupSpeechRecognition> | null>(null);
  const speakRef = useRef<{ cancel: () => void } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSpeechSupported(
      'SpeechRecognition' in window || 'webkitSpeechRecognition' in window
    );
  }, []);

  useEffect(() => {
    setPageContext(getPageContext(pathname));
  }, [pathname]);

  const cancelSpeech = useCallback(() => {
    speakRef.current?.cancel();
    speakRef.current = null;
    setIsSpeaking(false);
    setVoiceWave(false);
    setSpeakingMsgIndex(null);
  }, []);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setIsListening(false);
    setVoiceWave(false);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!isOpen) {
      cancelSpeech();
      stopListening();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const startListening = useCallback(() => {
    if (!speechSupported) return;
    cancelSpeech();

    const lang = selectedLanguage === 'auto' ? 'hi-IN' : selectedLanguage;

    const rec = setupSpeechRecognition(
      lang,
      (text) => {
        setInput(text);
        setIsListening(false);
        setVoiceWave(false);
        if (selectedLanguage === 'auto') {
          const detected = detectLanguageFromText(text);
          if (detected) setDetectedLanguage(detected);
        }
      },
      () => {
        setIsListening(false);
        setVoiceWave(false);
      },
      () => {
        setIsListening(false);
        setVoiceWave(false);
      }
    );

    if (rec.isSupported) {
      recognitionRef.current = rec;
      rec.start();
      setIsListening(true);
      setVoiceWave(true);
    }
  }, [speechSupported, selectedLanguage, cancelSpeech]);

  const speakMessage = useCallback((text: string, msgId: number) => {
    cancelSpeech();
    const lang = detectedLanguage || (selectedLanguage === 'auto' ? 'hi-IN' : selectedLanguage);
    setSpeakingMsgIndex(msgId);

    const controller = speakResponse(
      text,
      lang,
      () => { setIsSpeaking(true); setVoiceWave(true); },
      () => { setIsSpeaking(false); setVoiceWave(false); setSpeakingMsgIndex(null); }
    );
    speakRef.current = controller;
  }, [detectedLanguage, selectedLanguage, cancelSpeech]);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isProcessing) return;
    cancelSpeech();

    const userMsg: MessageWithId = { _id: nextId(), role: 'user', content: text, language: detectedLanguage };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsProcessing(true);

    try {
      const result = await generateAIResponse(
        text,
        pageContext,
        messages,
        { apiKey: API_KEY, language: selectedLanguage },
        detectedLanguage
      );

      const assistantId = nextId();
      const assistantMsg: MessageWithId = {
        _id: assistantId,
        role: 'assistant',
        content: result.text,
        resources: result.recommendedResources,
      };

      setMessages(prev => [...prev, assistantMsg]);

      setTimeout(() => {
        speakMessage(result.text, assistantId);
      }, 300);
    } catch {
      const fallbackMsg: MessageWithId = {
        _id: nextId(),
        role: 'assistant',
        content: 'Maaf kijiye, kuch error aa gaya. Kripya dubara koshish karein. / Sorry, something went wrong. Please try again.',
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsProcessing(false);
    }
  }, [isProcessing, cancelSpeech, detectedLanguage, pageContext, messages, selectedLanguage, speakMessage]);

  const quickAction = useCallback((text: string) => {
    setInput(text);
    sendMessage(text);
  }, [sendMessage]);

  const currentLang = detectedLanguage ||
    (selectedLanguage === 'auto' ? 'hi-IN' as IndianLangCode : selectedLanguage);

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 text-white rounded-full shadow-2xl flex items-center justify-center shadow-violet-500/25 hover:shadow-violet-500/40 transition-shadow"
            aria-label="Open voice assistant"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Bot size={24} />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-6 right-6 z-50 w-80 sm:w-96 h-[560px] bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-purple-100/50 shadow-purple-500/10"
          >
            <div className="bg-gradient-to-r from-violet-600 to-purple-600 text-white px-4 py-3 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="bg-white/20 rounded-lg p-1">
                  <Sparkles size={16} />
                </div>
                <div className="min-w-0">
                  <span className="font-semibold text-sm block truncate">Voice Assistant</span>
                  <p className="text-[10px] text-violet-200 truncate">
                    {pageContext.title} &middot; {getLanguageName(currentLang)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <div className="relative">
                  <button
                    onClick={() => setShowLangPicker(!showLangPicker)}
                    className="hover:bg-white/20 rounded-lg p-1.5 transition-colors"
                    title="Change language"
                  >
                    <Globe size={15} />
                  </button>
                  <AnimatePresence>
                    {showLangPicker && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="absolute bottom-full right-0 mb-2 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 w-44 max-h-64 overflow-y-auto"
                      >
                        {INDIAN_LANGUAGES.map(lang => (
                          <button
                            key={lang.code}
                            onClick={() => {
                              setSelectedLanguage(lang.code);
                              setDetectedLanguage(undefined);
                              setShowLangPicker(false);
                            }}
                            className={`w-full text-left px-3 py-1.5 text-sm hover:bg-purple-50 transition-colors flex items-center justify-between ${
                              selectedLanguage === lang.code ? 'text-purple-600 font-medium bg-purple-50/50' : 'text-gray-700'
                            }`}
                          >
                            <span>{lang.native}</span>
                            <span className="text-xs text-gray-400">{lang.name}</span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <button
                  onClick={() => { setIsOpen(false); cancelSpeech(); }}
                  className="hover:bg-white/20 rounded-lg p-1.5 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-gray-50/50 to-white/50">
              {messages.map((msg) => (
                <motion.div
                  key={msg._id}
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-violet-500 to-purple-600 text-white rounded-br-md shadow-md'
                      : 'bg-white text-gray-700 rounded-bl-md shadow-sm border border-gray-100'
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.content}</p>

                    {msg.resources && msg.resources.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-gray-100 space-y-1.5">
                        {msg.resources.slice(0, 2).map((r, ri) => (
                          <a
                            key={ri}
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-xs bg-purple-50 rounded-lg p-2 hover:bg-purple-100 transition-colors group"
                          >
                            <span className="font-medium text-purple-700 group-hover:underline block truncate">
                              {r.name}
                            </span>
                            <span className="text-gray-500 text-[10px]">
                              {r.source} &middot; {r.subcategory}
                            </span>
                          </a>
                        ))}
                      </div>
                    )}

                    {msg.role === 'assistant' && (
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <button
                          onClick={() => speakMessage(msg.content, msg._id)}
                          className={`p-1 rounded-md transition-colors ${
                            speakingMsgIndex === msg._id
                              ? 'text-purple-500 bg-purple-50'
                              : 'text-gray-300 hover:text-purple-500 hover:bg-purple-50'
                          }`}
                          aria-label="Read aloud"
                        >
                          {speakingMsgIndex === msg._id && isSpeaking ? <VolumeX size={13} /> : <Volume2 size={13} />}
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {isProcessing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2">
                      <Loader2 size={14} className="animate-spin text-purple-500" />
                      <span className="text-xs text-gray-400">Thinking...</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {voiceWave && isListening && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-center py-2"
                >
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 3, 2].map((h, i) => (
                      <motion.div
                        key={i}
                        animate={{
                          height: [8, h * 6, 8],
                        }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: i * 0.1,
                          ease: 'easeInOut',
                        }}
                        className="w-1 bg-gradient-to-t from-violet-400 to-purple-500 rounded-full"
                      />
                    ))}
                    <span className="text-xs text-gray-400 ml-2">Listening...</span>
                  </div>
                </motion.div>
              )}

              {voiceWave && isSpeaking && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-center py-1"
                >
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 3, 2].map((h, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: [6, h * 4, 6] }}
                        transition={{
                          duration: 0.5,
                          repeat: Infinity,
                          delay: i * 0.08,
                          ease: 'easeInOut',
                        }}
                        className="w-0.5 bg-gradient-to-t from-emerald-400 to-green-500 rounded-full"
                      />
                    ))}
                    <span className="text-xs text-gray-400 ml-2">Speaking...</span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {messages.length <= 3 && !isProcessing && (
              <div className="px-4 pb-1">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: 'Schemes for farmers', text: 'Show me agriculture schemes for farmers' },
                    { label: 'Jobs', text: 'What government jobs are available?' },
                    { label: 'Education help', text: 'Tell me about education scholarships' },
                    { label: 'Health schemes', text: 'What health schemes are there?' },
                  ].map((action, i) => (
                    <button
                      key={i}
                      onClick={() => quickAction(action.text)}
                      className="text-[10px] bg-purple-50 text-purple-700 rounded-full px-2.5 py-1 hover:bg-purple-100 transition-colors flex items-center gap-1"
                    >
                      <ArrowRight size={10} />
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-gray-100/50 p-3 bg-white/80 backdrop-blur-sm flex-shrink-0">
              <div className="flex items-center gap-2">
                <button
                  onClick={isListening ? stopListening : startListening}
                  disabled={isProcessing}
                  className={`p-2.5 rounded-xl transition-all flex-shrink-0 ${
                    isListening
                      ? 'bg-red-500 text-white shadow-lg shadow-red-500/25'
                      : isProcessing
                      ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                      : 'bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-sm hover:shadow-md hover:shadow-violet-500/25'
                  }`}
                  aria-label={isListening ? 'Stop listening' : 'Start voice input'}
                >
                  {isListening ? <MicOff size={16} /> : <Mic size={16} />}
                </button>
                <div className="relative flex-1">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
                    placeholder={isListening ? 'Listening...' : 'Type or speak in any Indian language...'}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-400 focus:bg-white transition-all"
                    disabled={isProcessing}
                  />
                  {selectedLanguage === 'auto' && detectedLanguage && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                      {getLanguageName(detectedLanguage)}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim() || isProcessing}
                  className="p-2.5 bg-gradient-to-br from-violet-500 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/25 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex-shrink-0"
                >
                  {isProcessing
                    ? <Loader2 size={16} className="animate-spin" />
                    : <Send size={16} />
                  }
                </button>
              </div>
              {!speechSupported && (
                <p className="text-[10px] text-gray-400 mt-1.5 text-center">
                  Voice input not supported in this browser. You can still type.
                </p>
              )}
              {speechSupported && selectedLanguage === 'auto' && !detectedLanguage && (
                <p className="text-[10px] text-gray-400 mt-1.5 text-center">
                  Speak in Hindi, English, or any Indian language &middot; Auto-detect is ON
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
