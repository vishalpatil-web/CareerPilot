import { motion } from 'framer-motion';
import {
    Search,
    Book,
    MessageCircle,
    FileQuestion,
    Video,
    ChevronRight,
    ExternalLink,
    LifeBuoy,
    Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const faqs = [
    {
        q: "How does the AI Career Fit Score work?",
        a: "Our AI analyzes your skills, experience, and the current market demand to calculate a percentage. It factors in how many of your skills match the top 10% of high-paying jobs in your field."
    },
    {
        q: "Can I export my AI-optimized resume?",
        a: "Yes! Once the analyzer completes its review, you can download your resume in ATS-friendly PDF or DOCX formats directly from the Resume Analyzer tab."
    },
    {
        q: "How often are the market trends updated?",
        a: "The Market Insights dashboard pulls real-time data from global and Indian job boards every 6 hours to ensure you have the latest information."
    },
    {
        q: "How do I book a session with an AI Mentor?",
        a: "The Career Mentor is available 24/7. Simply type your question in the Mentor tab and our specialized career agents will provide tailored guidance instantly."
    }
];

export default function HelpCenter() {
    return (
        <div className="space-y-8 pb-12">
            {/* Hero Section */}
            <div className="relative overflow-hidden rounded-[2.5rem] bg-indigo p-8 md:p-12 text-white">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl animate-pulse" />
                <div className="relative z-10 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md mb-6 text-xs font-bold uppercase tracking-widest">
                        <LifeBuoy className="w-3 h-3" /> Support Hub
                    </div>
                    <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">How can we help you fly further?</h1>
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo" />
                        <Input
                            placeholder="Search for articles, guides, or help topics..."
                            className="h-14 pl-12 pr-4 rounded-2xl bg-white border-none text-slate-900 text-lg shadow-glow-lg"
                        />
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Categories */}
                <div className="md:col-span-2 space-y-8">
                    <section>
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Book className="w-5 h-5 text-indigo" />
                            Knowledge Base
                        </h2>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {[
                                { title: 'Getting Started', count: 12, icon: Sparkles },
                                { title: 'AI Tools Guide', count: 8, icon: MessageCircle },
                                { title: 'Account & Billing', count: 5, icon: FileQuestion },
                                { title: 'Video Tutorials', count: 15, icon: Video },
                            ].map((cat, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -5 }}
                                    className="glass-card p-6 cursor-pointer border-border hover:border-indigo/50 transition-all group dark:bg-slate-900/40"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-indigo/10 flex items-center justify-center mb-4 group-hover:bg-indigo group-hover:text-white transition-colors text-indigo">
                                        <cat.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="font-bold mb-1">{cat.title}</h3>
                                    <p className="text-xs text-muted-foreground">{cat.count} curated articles</p>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <FileQuestion className="w-5 h-5 text-indigo" />
                            Frequently Asked Questions
                        </h2>
                        <div className="space-y-4">
                            {faqs.map((faq, i) => (
                                <details key={i} className="glass-card group dark:bg-slate-900/40 border-border dark:border-indigo/10">
                                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-bold">
                                        {faq.q}
                                        <ChevronRight className="w-5 h-5 text-muted-foreground group-open:rotate-90 transition-transform" />
                                    </summary>
                                    <div className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed">
                                        {faq.a}
                                    </div>
                                </details>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Contact Sidebar */}
                <div className="space-y-6">
                    <div className="glass-card p-8 bg-gradient-to-br from-indigo/5 to-purple/5 text-center">
                        <div className="w-20 h-20 bg-indigo rounded-3xl mx-auto flex items-center justify-center shadow-glow-md mb-6">
                            <MessageCircle className="w-10 h-10 text-white" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Still need help?</h3>
                        <p className="text-sm text-muted-foreground mb-8">Our expert career support agents are available Mon-Fri.</p>
                        <Button className="w-full bg-indigo text-white h-12 rounded-xl shadow-glow-sm">
                            Contact Support
                        </Button>
                        <button className="mt-4 text-xs font-bold text-muted-foreground hover:text-indigo transition-colors flex items-center gap-2 mx-auto uppercase tracking-widest">
                            Join Discord Community <ExternalLink className="w-3 h-3" />
                        </button>
                    </div>

                    <div className="glass-card p-6 border-indigo/20 bg-indigo/5">
                        <h4 className="font-bold text-sm mb-4">Latest Updates</h4>
                        <div className="space-y-4">
                            <div className="flex gap-4">
                                <span className="w-2 h-2 rounded-full bg-indigo mt-1.5 shrink-0" />
                                <p className="text-xs font-medium">New: Hindi language support added to AI Interview Coach.</p>
                            </div>
                            <div className="flex gap-4">
                                <span className="w-2 h-2 rounded-full bg-indigo mt-1.5 shrink-0" />
                                <p className="text-xs font-medium">Market Trends data now includes 50+ new Indian cities.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
