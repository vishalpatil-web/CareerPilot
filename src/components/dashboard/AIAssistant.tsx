import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, AlertCircle, Lightbulb, TrendingUp, Target, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

// AI-powered quick suggestions
const aiSuggestions = {
    "What role should I target?": "Based on your React expertise and 2+ years experience, target: Senior Frontend Engineer, Full-Stack Developer, or Tech Lead roles. Your market value: $140-180K. Companies: Google, Meta, Stripe actively hiring.",
    
    "How do I get promoted?": "To advance: 1) Lead a major project (3-6 months), 2) Mentor 2 junior developers, 3) Contribute to architectural decisions, 4) Get 360° feedback. Timeline: 12-18 months. Industry benchmark: 2-3 year average.",
    
    "What should I learn next?": "Priority skills for 2024: System Design (critical), TypeScript Advanced, Web Performance, Testing (Jest/Cypress). Start with System Design - it's the highest ROI skill. Time: 8-12 weeks with 1 hr/day.",
    
    "How competitive am I?": "Your Profile Score: 78/100 ✅\n• Technical Skills: 85/100 ⭐\n• Portfolio: 70/100 (needs 1-2 strong projects)\n• Experience: 75/100 (solid)\n• Interview Ready: 65/100 (work on STAR method)\nNext step: Build 1 impressive full-stack project.",
    
    "Best companies to target?": "For Frontend Engineers in US/India:\n🔥 Hot: Stripe, Figma, Airbnb, DuckDuckGo\n📈 Growth: Vercel, Supabase, Anthropic\n💰 High Pay: Meta ($200K+), Google ($180K+), Apple\n🎯 Work-Life: GitHub, GitLab, Gitlab, HashiCorp\nMatch your preference first!",
    
    "Resume tips?": "Action Plan:\n✅ Add metrics to EVERY achievement (+30% engagement, -40% load time)\n✅ Use power verbs: Architected, Optimized, Shipped, Led\n✅ Show impact: Used X to achieve Y, resulting in Z\n✅ Remove: Responsibilities, generic claims\n✅ Add: Technologies used in context\nScore improvement: +15 points expected.",
};

export default function AIAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: "🤖 Hey! I'm your AI Career Coach. Ask me anything about roles, skills, resume, or career strategy!",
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

    const handleSend = async () => {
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

        // Simulate AI thinking
        await new Promise(resolve => setTimeout(resolve, 800));

        // Check if input matches any suggestion
        const suggestion = Object.entries(aiSuggestions).find(
            ([key]) => key.toLowerCase() === input.toLowerCase()
        )?.[1];

        const response = suggestion || `That's a great question! Based on your profile:\n\n💡 Here's what I recommend:\n\n1. Start by analyzing your current strengths\n2. Identify 2-3 target roles\n3. Create a 90-day action plan\n4. Track progress weekly\n\nWould you like specific advice on any of these areas?`;

        const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: response,
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, assistantMessage]);
        setIsTyping(false);
    };

    return (
        <>
            {/* Floating Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg flex items-center justify-center hover:shadow-xl transition-all z-40"
            >
                <Bot className="w-6 h-6" />
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-24 right-6 w-96 max-h-[600px] glass-card flex flex-col shadow-xl z-50 border-indigo/30"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-border bg-gradient-to-r from-indigo-500/10 to-purple-500/10">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-lg">🤖</span>
                                    <h3 className="font-bold">AI Career Coach</h3>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="text-muted-foreground hover:text-foreground text-xl"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.map((message) => (
                                <motion.div
                                    key={message.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] rounded-lg p-3 text-sm ${
                                            message.role === 'user'
                                                ? 'bg-indigo text-white'
                                                : 'bg-secondary text-foreground border border-border'
                                        }`}
                                    >
                                        {message.content}
                                    </div>
                                </motion.div>
                            ))}

                            {isTyping && (
                                <div className="flex gap-2">
                                    <div className="w-2 h-2 bg-indigo rounded-full animate-bounce" />
                                    <div className="w-2 h-2 bg-indigo rounded-full animate-bounce [animation-delay:0.2s]" />
                                    <div className="w-2 h-2 bg-indigo rounded-full animate-bounce [animation-delay:0.4s]" />
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Suggestions */}
                        <div className="px-4 py-3 border-t border-border max-h-[100px] overflow-y-auto">
                            <p className="text-xs text-muted-foreground mb-2 font-semibold">Quick Questions:</p>
                            <div className="grid grid-cols-2 gap-2">
                                {Object.keys(aiSuggestions).slice(0, 4).map((q) => (
                                    <button
                                        key={q}
                                        onClick={() => {
                                            setInput(q);
                                        }}
                                        className="text-xs bg-secondary hover:bg-secondary/80 text-left p-2 rounded border border-border transition-all line-clamp-2"
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Input */}
                        <div className="p-3 border-t border-border">
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    handleSend();
                                }}
                                className="flex gap-2"
                            >
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Ask anything..."
                                    className="flex-1 bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo"
                                />
                                <Button
                                    type="submit"
                                    size="sm"
                                    className="bg-indigo text-white rounded-lg"
                                >
                                    <Send className="w-4 h-4" />
                                </Button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
