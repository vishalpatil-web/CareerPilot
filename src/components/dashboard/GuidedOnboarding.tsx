import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronRight, X, Play, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Step {
    title: string;
    content: string;
    selector: string;
}

export default function GuidedOnboarding() {
    const [isVisible, setIsVisible] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    const steps: Step[] = [
        {
            title: "Welcome to CareerPilot!",
            content: "I'm your AI Pilot. I'll help you navigate the fastest route to your dream career. Ready to start?",
            selector: "body"
        },
        {
            title: "Your Hub",
            content: "The Dashboard gives you a 360-degree view of your career health and top job recommendations.",
            selector: "#dashboard-nav"
        },
        {
            title: "AI Quick Commands",
            content: "Press Cmd+K (or Ctrl+K) anywhere to search and jump between tools instantly.",
            selector: "#search-trigger"
        },
        {
            title: "Daily Action",
            content: "Check your 'Actionable Nudges' every morning to stay ahead of the competition.",
            selector: "#nudge-section"
        }
    ];

    useEffect(() => {
        const hasSeenOnboarding = localStorage.getItem('careerpilot_onboarding');
        if (!hasSeenOnboarding) {
            const timer = setTimeout(() => setIsVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        localStorage.setItem('careerpilot_onboarding', 'true');
    };

    const nextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            handleClose();
        }
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-slate-900/40 backdrop-blur-md"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="w-full max-w-md bg-card border border-border rounded-[2rem] shadow-glow-lg overflow-hidden relative z-10"
                    >
                        <div className="bg-indigo p-8 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                            <div className="relative z-10 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                                    <Sparkles className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-xl">{steps[currentStep].title}</h3>
                                    <p className="text-indigo-100 text-xs mt-1">AI Career Pilot • Step {currentStep + 1} of {steps.length}</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-8">
                            <p className="text-muted-foreground leading-relaxed mb-8">
                                {steps[currentStep].content}
                            </p>
                            <div className="flex items-center justify-between">
                                <div className="flex gap-1">
                                    {steps.map((_, i) => (
                                        <div
                                            key={i}
                                            className={`h-1 rounded-full transition-all ${i === currentStep ? 'w-6 bg-indigo' : 'w-2 bg-secondary'}`}
                                        />
                                    ))}
                                </div>
                                <div className="flex gap-3">
                                    <Button variant="ghost" size="sm" onClick={handleClose}>Skip</Button>
                                    <Button size="sm" onClick={nextStep} className="bg-indigo text-white rounded-xl px-6">
                                        {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
                                        <ChevronRight className="w-4 h-4 ml-1" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={handleClose}
                            className="absolute top-4 right-4 p-2 text-white/60 hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
