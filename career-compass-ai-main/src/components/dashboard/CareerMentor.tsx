import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, User, Sparkles, Brain, Bot, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

export default function CareerMentor() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: "Hello! I'm your Career Mentor. I'm here to help you navigate your professional journey, answer questions about job roles, and provide guidance based on UN SDG-8 principles. How can I assist you today?",
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulated AI Response
        setTimeout(() => {
            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: getSimulatedResponse(input),
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, assistantMessage]);
            setIsTyping(false);
        }, 1500);
    };

    const getSimulatedResponse = (query: string) => {
        const q = query.toLowerCase();
        if (q.includes('career') || q.includes('job')) {
            return "That's a great question! Based on current market trends in India, careers in AI, sustainable tech, and digital transformation are seeing massive growth. Since you're interested in decentralized work (SDG-8), I'd recommend looking into remote-first companies that prioritize employee well-being.";
        }
        if (q.includes('skill') || q.includes('learn')) {
            return "To stay competitive, focusing on both technical and 'human' skills is key. Beyond coding or data analysis, skills like emotional intelligence, complex problem-solving, and adaptability are highly valued by recruiters today.";
        }
        if (q.includes('salary')) {
            return "Salaries for entry-level roles in tech generally range from ₹6 LPA to ₹12 LPA in major Indian hubs like Bengaluru and Hyderabad. However, specialized roles in AI or Cloud can command upwards of ₹15 LPA for freshers.";
        }
        return "I hear you. Career transitions or starting out can be overwhelming, but taking small consistent steps is the best way forward. Would you like me to analyze a specific role or suggest a learning roadmap for you?";
    };

    return (
        <div className="flex flex-col h-[calc(100vh-200px)]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="font-display text-2xl lg:text-3xl font-bold mb-2">Career Mentor AI</h1>
                    <p className="text-muted-foreground">Ask anything about your career path or professional growth.</p>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan/10 border border-cyan/20">
                    <Sparkles className="w-4 h-4 text-cyan" />
                    <span className="text-sm font-medium text-cyan">AI Mentor Active</span>
                </div>
            </div>

            <div className="flex-1 glass-card flex flex-col overflow-hidden">
                {/* Messages Layout */}
                <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
                    <AnimatePresence initial={false}>
                        {messages.map((message) => (
                            <motion.div
                                key={message.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`flex gap-3 max-w-[85%] md:max-w-[70%] ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${message.role === 'user' ? 'bg-indigo text-white' : 'bg-secondary text-indigo'}`}>
                                        {message.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                                    </div>
                                    <div className={`p-4 rounded-2xl ${message.role === 'user' ? 'bg-indigo text-white rounded-tr-none' : 'bg-secondary text-foreground rounded-tl-none'}`}>
                                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                                        <p className={`text-[10px] mt-2 opacity-50 ${message.role === 'user' ? 'text-white' : 'text-muted-foreground'}`}>
                                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex justify-start"
                        >
                            <div className="flex gap-3">
                                <div className="w-10 h-10 rounded-xl bg-secondary text-indigo flex items-center justify-center shadow-sm">
                                    <Bot className="w-5 h-5" />
                                </div>
                                <div className="bg-secondary p-4 rounded-2xl rounded-tl-none flex gap-1">
                                    <span className="w-1.5 h-1.5 bg-indigo/40 rounded-full animate-bounce" />
                                    <span className="w-1.5 h-1.5 bg-indigo/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                                    <span className="w-1.5 h-1.5 bg-indigo/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                                </div>
                            </div>
                        </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Suggested Questions */}
                <div className="px-6 py-3 border-t border-border flex gap-2 overflow-x-auto no-scrollbar">
                    {["What skills should I learn?", "Salary for Software Engineers in India?", "How to improve my resume?", "Career switch advice"].map(suggestion => (
                        <Button
                            key={suggestion}
                            variant="outline"
                            size="sm"
                            className="whitespace-nowrap rounded-full text-xs text-muted-foreground hover:text-indigo hover:border-indigo transition-all"
                            onClick={() => {
                                setInput(suggestion);
                            }}
                        >
                            <HelpCircle className="w-3 h-3 mr-1" />
                            {suggestion}
                        </Button>
                    ))}
                </div>

                {/* Input Area */}
                <div className="p-4 md:p-6 bg-secondary/30 border-t border-border">
                    <div className="max-w-4xl mx-auto flex gap-3">
                        <div className="relative flex-1">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ask me anything about your career..."
                                className="w-full h-12 pl-5 pr-12 rounded-2xl bg-card border border-border focus:ring-2 focus:ring-indigo/50 focus:border-indigo outline-none transition-all shadow-sm"
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim() || isTyping}
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-indigo text-white flex items-center justify-center hover:bg-indigo-dark disabled:opacity-50 disabled:bg-muted transition-all"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                    <p className="text-center text-[10px] text-muted-foreground mt-3">
                        Your conversations are private and used ONLY to personalized your career recommendations.
                    </p>
                </div>
            </div>
        </div>
    );
}
