import { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { processMessage } from '../services/chatService';
import Disclaimer from '../components/Disclaimer';
import { Send, Bot, User, Volume2, VolumeX, Trash2 } from 'lucide-react';

export default function AIChatAssistant() {
    const { isDark } = useTheme();
    const { t } = useLanguage();
    const [messages, setMessages] = useState([
        { role: 'ai', content: t('chatWelcome') }
    ]);
    const [input, setInput] = useState('');
    const [thinking, setThinking] = useState(false);
    const [speaking, setSpeaking] = useState(null);
    const bottomRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = () => {
        if (!input.trim() || thinking) return;
        const userMsg = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setThinking(true);

        setTimeout(() => {
            const response = processMessage(userMsg);
            setMessages(prev => [...prev, { role: 'ai', content: response }]);
            setThinking(false);
        }, 800);
    };

    const speakText = (text, idx) => {
        if (speaking === idx) {
            speechSynthesis.cancel();
            setSpeaking(null);
            return;
        }
        const clean = text.replace(/\*\*/g, '').replace(/[#•]/g, '').replace(/\n/g, '. ');
        const utterance = new SpeechSynthesisUtterance(clean);
        utterance.rate = 0.9;
        utterance.onend = () => setSpeaking(null);
        setSpeaking(idx);
        speechSynthesis.speak(utterance);
    };

    const clearChat = () => {
        speechSynthesis.cancel();
        setSpeaking(null);
        setMessages([{ role: 'ai', content: t('chatWelcome') }]);
    };

    const quickQuestions = [
        "My hemoglobin is 9.5, is it serious?",
        "What does high WBC mean?",
        "What is anemia?",
        "Is creatinine 1.8 dangerous?",
        "What is normal blood sugar?",
        "My cholesterol is 240, what should I do?"
    ];

    return (
        <div className="page-enter max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col" style={{ height: 'calc(100vh - 64px)' }}>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDark ? 'bg-neon-blue/10' : 'bg-medical-100'
                        }`}>
                        <Bot className={`w-5 h-5 ${isDark ? 'text-neon-blue' : 'text-medical-600'}`} />
                    </div>
                    <div>
                        <h1 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {t('askLabAI')}
                        </h1>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                            Your AI Lab Report Assistant
                        </p>
                    </div>
                </div>
                <button onClick={clearChat} className={`p-2 rounded-lg ${isDark ? 'text-gray-400 hover:bg-white/5' : 'text-gray-500 hover:bg-gray-100'
                    }`} title="Clear chat">
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>

            {/* Chat Area */}
            <div className={`flex-1 overflow-y-auto rounded-2xl p-4 space-y-4 ${isDark ? 'bg-navy-800 border border-navy-700' : 'bg-white border border-medical-200'
                }`}>
                {/* Quick Questions */}
                {messages.length <= 1 && (
                    <div className="mb-4">
                        <p className={`text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Try asking:</p>
                        <div className="flex flex-wrap gap-2">
                            {quickQuestions.map((q, i) => (
                                <button
                                    key={i}
                                    onClick={() => { setInput(q); }}
                                    className={`text-xs px-3 py-2 rounded-xl transition-all ${isDark
                                            ? 'bg-neon-blue/10 text-neon-blue hover:bg-neon-blue/20 border border-neon-blue/20'
                                            : 'bg-medical-50 text-medical-600 hover:bg-medical-100 border border-medical-200'
                                        }`}
                                >
                                    {q}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Messages */}
                {messages.map((msg, i) => (
                    <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}>
                        {msg.role === 'ai' && (
                            <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${isDark ? 'bg-neon-blue/10' : 'bg-medical-100'
                                }`}>
                                <Bot className={`w-4 h-4 ${isDark ? 'text-neon-blue' : 'text-medical-600'}`} />
                            </div>
                        )}
                        <div className={`max-w-[80%] ${msg.role === 'user' ? 'chat-user' : 'chat-ai'}`}>
                            <div className="whitespace-pre-wrap text-sm leading-relaxed" dangerouslySetInnerHTML={{
                                __html: msg.content
                                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                    .replace(/\n/g, '<br/>')
                            }} />
                            {msg.role === 'ai' && i > 0 && (
                                <button
                                    onClick={() => speakText(msg.content, i)}
                                    className={`mt-2 flex items-center gap-1 text-xs px-2 py-1 rounded-lg ${speaking === i
                                            ? 'bg-red-500/10 text-red-400'
                                            : isDark ? 'bg-white/5 text-gray-400 hover:text-white' : 'bg-gray-100 text-gray-500 hover:text-gray-700'
                                        }`}
                                >
                                    {speaking === i ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                                    {speaking === i ? t('stopListening') : t('listen')}
                                </button>
                            )}
                        </div>
                        {msg.role === 'user' && (
                            <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${isDark ? 'bg-medical-500/20' : 'bg-medical-100'
                                }`}>
                                <User className={`w-4 h-4 ${isDark ? 'text-medical-400' : 'text-medical-600'}`} />
                            </div>
                        )}
                    </div>
                ))}

                {/* Thinking indicator */}
                {thinking && (
                    <div className="flex gap-3 animate-fade-in">
                        <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${isDark ? 'bg-neon-blue/10' : 'bg-medical-100'
                            }`}>
                            <Bot className={`w-4 h-4 ${isDark ? 'text-neon-blue' : 'text-medical-600'}`} />
                        </div>
                        <div className={`chat-ai flex items-center gap-2`}>
                            <div className="flex gap-1">
                                <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? 'bg-neon-blue' : 'bg-medical-500'}`} style={{ animationDelay: '0ms' }} />
                                <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? 'bg-neon-blue' : 'bg-medical-500'}`} style={{ animationDelay: '150ms' }} />
                                <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? 'bg-neon-blue' : 'bg-medical-500'}`} style={{ animationDelay: '300ms' }} />
                            </div>
                            <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Analyzing...</span>
                        </div>
                    </div>
                )}
                <div ref={bottomRef} />
            </div>

            {/* Input Area */}
            <div className={`mt-4 flex gap-3`}>
                <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder={t('typeQuestion')}
                    className={`input-field flex-1 ${isDark ? 'bg-navy-800 border-navy-700' : ''}`}
                />
                <button
                    onClick={handleSend}
                    disabled={!input.trim() || thinking}
                    className="btn-primary px-5 disabled:opacity-50"
                >
                    <Send className="w-5 h-5" />
                </button>
            </div>

            <div className="mt-4">
                <Disclaimer />
            </div>
        </div>
    );
}
