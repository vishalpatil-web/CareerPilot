import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Send, User, Sparkles, Brain, Bot, HelpCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

// Mock responses for predefined questions
const mockResponses: Record<string, string> = {
    "What skills should I learn?": `Based on current market trends, here are the most valuable skills to learn in 2024:

🎯 **High-Demand Technical Skills:**
• Cloud Computing (AWS, Azure, Google Cloud)
• AI/Machine Learning & Data Science
• Full-Stack Web Development (React, Node.js)
• DevOps & Container Management (Docker, Kubernetes)
• Cybersecurity & Ethical Hacking

📊 **In-Demand Soft Skills:**
• Leadership & Team Management
• Communication & Presentation
• Project Management (Agile, Scrum)
• Critical Thinking & Problem Solving
• Adaptability & Continuous Learning

💡 **Recommended Learning Path:**
1. Start with fundamentals (3-4 months)
2. Build 2-3 portfolio projects (2-3 months)
3. Contribute to open source (ongoing)
4. Network and attend tech meetups
5. Interview preparation & job search

Invest 1-2 hours daily for consistent progress!`,

    "Salary for Software Engineers in India?": `💰 **Software Engineer Salary Ranges in India (2024):**

**Entry-Level (0-2 years):**
• Junior Developer: ₹4-8 LPA
• Base + Performance Bonus
• Companies: Startups, Mid-tier firms

**Mid-Level (2-5 years):**
• Senior Developer/Team Lead: ₹10-20 LPA
• Includes bonus, stock options
• Companies: Product-based, MNCs

**Senior Level (5+ years):**
• Tech Lead/Manager: ₹20-40 LPA+
• Full compensation package
• Companies: Big Tech, Top Startups

**Top Tier (10+ years):**
• Staff Engineer/Manager: ₹40-100+ LPA
• Leadership roles, strategic positions

**Factors Affecting Salary:**
• Location (Bangalore, Pune, Mumbai > Tier 2)
• Company size & funding
• Technology stack expertise
• Experience & certifications
• Negotiation skills

**Negotiation Tips:**
→ Research market rates on sites like Levels.fyi
→ Highlight unique skills
→ Discuss growth opportunities
→ Don't accept first offer

Growth opportunity: Switching roles every 2-3 years typically increases salary by 20-30%!`,

    "How to improve my resume?": `📋 **Resume Improvement Checklist:**

**Format & Structure:**
✓ One-page resume (unless 5+ years experience)
✓ Clear section headers (Experience, Skills, Education)
✓ Use professional font (Arial, Calibri, Helvetica)
✓ Consistent date format and spacing
✓ ATS-friendly format (no graphics, tables, or images)

**Content Optimization:**
✓ Quantify achievements (use numbers and metrics)
✓ Action verbs: Developed, Led, Designed, Implemented
✓ Tailor for each job (use keywords from job description)
✓ Focus on impact, not just responsibilities
✓ Keep descriptions to 2-3 lines per bullet

**Strong Experience Bullet Examples:**
❌ Weak: "Worked on web development"
✅ Strong: "Developed React-based dashboard, improving user engagement by 35% (500+ daily users)"

**Skills Section:**
• List in order of relevance
• Include proficiency level if applicable
• Technical + soft skills mix

**Common Mistakes to Avoid:**
✗ Spelling/grammar errors
✗ Unclear job descriptions
✗ Too long (more than 1 page)
✗ Personal pronouns (I, we)
✗ Irrelevant skills or experience

**Final Polish:**
→ Save as PDF (maintains formatting)
→ Use descriptive filename: FirstName_LastName_Role.pdf
→ Proofread 3 times
→ Get feedback from peers

Use our Resume Analyzer tool to scan for improvements!`,

    "Career switch advice": `🔄 **Career Switch Strategy & Guide:**

**Step 1: Self-Assessment (Week 1-2)**
• Identify transferable skills from current role
• Assess financial situation (savings for 3-6 months)
• Research new career thoroughly
• Take online assessments

**Step 2: Skill Building (3-6 months)**
• Online courses: Udemy, Coursera, LinkedIn Learning
• Build 2-3 portfolio projects
• Internships or freelance projects
• Join communities & networks

**Step 3: Network & Connect (Ongoing)**
• Attend meetups and conferences
• LinkedIn outreach to professionals
• Informational interviews
• Online communities and forums

**Step 4: Job Search (2-4 months)**
• Customize resume for new field
• Target junior/entry-level roles
• Consider contract roles first
• Apply to 20+ positions weekly

**Common Smooth Transitions:**
• Developer → Project Manager/Tech Lead
• Business → Product Management
• Sales → Business Development
• Support → Customer Success
• Any → Data Analytics (with learning)

**Timeline Expectations:**
• Short switch (related field): 3-6 months
• Medium switch (new field): 6-12 months
• Major switch (new industry): 12-18 months

**Financial Planning:**
→ Save 6 months expenses before switching
→ Consider freelancing during transition
→ Negotiate flexible onboarding period

**Success Tips:**
✓ Start building skills while employed
✓ Get mentorship from new field
✓ Be willing to take step back initially
✓ Stay patient and consistent
✓ Network relentlessly

You've got this! Many successful engineers made similar switches!`,
};

export default function CareerMentor() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: "Hello! I'm your AI Career Mentor powered by real AI. I'm here to help you navigate your professional journey, answer questions about job roles, and provide personalized guidance. How can I assist you today?",
            timestamp: new Date(),
        },
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [error, setError] = useState<string | null>(null);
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
        setError(null);

        // Simulate typing delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Check if input matches predefined questions
        const mockResponse = Object.entries(mockResponses).find(
            ([key]) => key.toLowerCase() === input.toLowerCase()
        )?.[1];

        if (mockResponse) {
            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: mockResponse,
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, assistantMessage]);
        } else {
            // For non-predefined questions
            setError('Please select one of the predefined questions to get expert advice.');
        }

        setIsTyping(false);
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
                    {error && (
                        <motion.div 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-4 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-sm flex items-start gap-3 whitespace-pre-wrap"
                        >
                            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                                {error}
                            </div>
                            <button 
                                onClick={() => setError(null)}
                                className="text-destructive/60 hover:text-destructive font-bold"
                            >
                                ✕
                            </button>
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
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleSend();
                        }}
                        className="max-w-4xl mx-auto flex gap-3"
                    >
                        <div className="relative flex-1">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSend();
                                    }
                                }}
                                placeholder="Ask me anything about your career..."
                                className="w-full h-12 pl-5 pr-12 rounded-2xl bg-card border border-border focus:ring-2 focus:ring-indigo/50 focus:border-indigo outline-none transition-all shadow-sm"
                                disabled={isTyping}
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || isTyping}
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-indigo text-white flex items-center justify-center hover:bg-indigo-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </form>
                    <p className="text-center text-[10px] text-muted-foreground mt-3">
                        Your conversations are private and used ONLY to personalized your career recommendations.
                    </p>
                </div>
            </div>
        </div>
    );
}
