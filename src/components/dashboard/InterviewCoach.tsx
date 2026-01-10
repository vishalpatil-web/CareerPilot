import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Award,
    Play,
    Mic,
    MicOff,
    Video,
    VideoOff,
    Brain,
    CheckCircle2,
    XCircle,
    Sparkles,
    ChevronRight,
    RefreshCcw,
    Zap,
    MessageSquare,
    Clock,
    MoreVertical,
    PhoneOff,
    UserCircle,
    Copy,
    Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

// Mock interview feedback data
const mockInterviewFeedback = {
    confidence: 82,
    clarity: 78,
    keywords: 85,
    strengths: [
        "Strong communication and articulation",
        "Technical knowledge demonstration",
        "Relevant examples from experience"
    ],
    weaknesses: [
        "Could improve response structure",
        "More specific metrics needed",
        "Practice STAR method more"
    ],
    feedback: `Your interview performance shows great potential! Here are detailed observations:

✅ **Strengths:**
• You communicated complex ideas clearly and confidently
• Used relevant examples from your experience
• Demonstrated strong technical knowledge in your field
• Good pacing and natural speaking style

📈 **Areas for Improvement:**
• Use more specific metrics and numbers in answers
• Apply STAR method (Situation, Task, Action, Result) more consistently
• Structure answers with clear beginning, middle, and end
• Include more questions back to the interviewer

💡 **Recommendations:**
1. Practice with the STAR framework for 15-30 min daily
2. Record yourself answering questions to improve delivery
3. Research company-specific questions and prepare examples
4. Practice active listening and asking follow-up questions
5. Get mock interview feedback from peers

Overall Score: 82/100 - Great start! Focus on structure and metrics.`
};

export default function InterviewCoach() {
    const [sessionActive, setSessionActive] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [timeLeft, setTimeLeft] = useState(120);
    const [results, setResults] = useState<any>(null);
    const [isMicOn, setIsMicOn] = useState(true);
    const [isVideoOn, setIsVideoOn] = useState(true);
    const [userAnswers, setUserAnswers] = useState<string[]>([]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isAskingQuestion, setIsAskingQuestion] = useState(false);
    const speechSynthesisRef = useRef<SpeechSynthesisUtterance | null>(null);

    const questions = [
        "Tell me about a time you faced a technical challenge and how you solved it.",
        "Why do you want to work at this company specifically?",
        "Describe your experience with React and state management.",
        "How do you handle conflict in a team environment?",
        "Where do you see yourself in the next five years professionally?"
    ];

    useEffect(() => {
        let timer: any;
        if (sessionActive && timeLeft > 0) {
            timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        } else if (timeLeft === 0 && sessionActive) {
            handleNext();
        }
        return () => clearInterval(timer);
    }, [sessionActive, timeLeft]);

    const startSession = () => {
        setSessionActive(true);
        setCurrentQuestion(0);
        setTimeLeft(120);
        setResults(null);
        setUserAnswers(new Array(questions.length).fill(''));
        setIsAnalyzing(false);
        // Ask the first question after a brief delay
        setTimeout(() => askQuestion(0), 1000);
    };

    const askQuestion = (questionIndex: number) => {
        setIsAskingQuestion(true);
        const question = questions[questionIndex];
        
        // Create speech synthesis utterance
        const utterance = new SpeechSynthesisUtterance(question);
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.volume = 1;
        
        utterance.onend = () => {
            setIsAskingQuestion(false);
        };
        
        speechSynthesisRef.current = utterance;
        window.speechSynthesis.speak(utterance);
    };

    const handleNext = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(prev => prev + 1);
            setTimeLeft(120);
            // Ask the next question after a brief delay
            setTimeout(() => askQuestion(currentQuestion + 1), 800);
        } else {
            finishSession();
        }
    };

    const finishSession = async () => {
        setIsAnalyzing(true);

        // Simulate analysis delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Use mock feedback data
        setResults(mockInterviewFeedback);
        setSessionActive(false);
        setIsAnalyzing(false);
    };

    return (
        <div className="space-y-6 pb-12">
            {!sessionActive ? (
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="font-display text-2xl lg:text-3xl font-bold mb-2">AI Interview Coach</h1>
                        <p className="text-muted-foreground">Practice mock interviews and get real-time feedback from our AI.</p>
                    </div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo/10 border border-indigo/20">
                        <Award className="w-4 h-4 text-indigo" />
                        <span className="text-sm font-medium text-indigo">Interview Mode: Technical</span>
                    </div>
                </div>
            ) : null}

            {!sessionActive && !results ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-12 text-center"
                >
                    <div className="max-w-xl mx-auto space-y-8">
                        <div className="flex justify-center gap-4">
                            <div className="w-20 h-20 rounded-2xl bg-indigo/10 flex items-center justify-center">
                                <Brain className="w-10 h-10 text-indigo" />
                            </div>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold mb-4">Ready to test your skills?</h2>
                            <p className="text-muted-foreground mb-8">
                                Our AI will ask you 5 specific questions based on your profile.
                                We'll analyze your voice, sentiment, and keyword usage.
                            </p>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-4 text-sm font-medium">
                            <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                                <div className="text-indigo mb-2">5 Questions</div>
                                <div className="text-xs text-muted-foreground">Role specific</div>
                            </div>
                            <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                                <div className="text-indigo mb-2">10 Minutes</div>
                                <div className="text-xs text-muted-foreground">Approx. duration</div>
                            </div>
                            <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                                <div className="text-indigo mb-2">Instant Feedback</div>
                                <div className="text-xs text-muted-foreground">AI Analysis</div>
                            </div>
                        </div>
                        <Button size="xl" onClick={startSession} className="bg-indigo text-white px-12 rounded-2xl group">
                            <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                            Start Mock Interview
                        </Button>
                    </div>
                </motion.div>
            ) : sessionActive ? (
                <motion.div
                    layout
                    className="glass-card overflow-hidden bg-slate-950 border-slate-800 relative h-[80vh] flex flex-col"
                >
                    {/* Header */}
                    <div className="absolute top-0 left-0 right-0 p-4 z-20 flex justify-between items-start bg-gradient-to-b from-black/60 to-transparent">
                        <div className="flex items-center gap-3">
                            <div className="bg-indigo-600 px-3 py-1 rounded-full text-xs font-bold text-white flex items-center gap-2">
                                <span className="w-2 h-2 bg-white rounded-full animate-pulse" /> LIVE
                            </div>
                            <Badge variant="outline" className="text-white border-white/20 bg-black/20 backdrop-blur-md">
                                Question {currentQuestion + 1}/5
                            </Badge>
                        </div>
                        <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-white font-mono font-bold flex items-center gap-2">
                            <Clock className="w-4 h-4 text-indigo-400" />
                            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                        </div>
                    </div>

                    {/* Main Video Area (AI Agent) */}
                    <div className="flex-1 relative flex items-center justify-center bg-slate-900">
                        {/* AI Avatar Loop */}
                        <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-1 animate-pulse shadow-glow-lg">
                            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center relative overflow-hidden">
                                <Brain className="w-16 h-16 text-indigo-400 relative z-10" />
                                <div className="absolute inset-0 bg-indigo-500/20 blur-xl animate-pulse" />
                            </div>
                        </div>

                        {/* Audio Waveform visualization */}
                        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 flex items-end gap-1 h-12">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
                                <motion.div
                                    key={i}
                                    className="w-1.5 bg-indigo-400 rounded-full"
                                    animate={{ height: [10, Math.random() * 40 + 10, 10] }}
                                    transition={{ repeat: Infinity, duration: 0.5 + Math.random() * 0.5, ease: "easeInOut" }}
                                />
                            ))}
                        </div>

                        {/* Question Overlay */}
                        <div className="absolute bottom-8 left-8 right-8 text-center">
                            {isAskingQuestion && (
                                <div className="mb-4 flex justify-center gap-2">
                                    {[1, 2, 3].map(i => (
                                        <motion.span
                                            key={i}
                                            className="w-3 h-3 bg-indigo-400 rounded-full"
                                            animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                                            transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
                                        />
                                    ))}
                                </div>
                            )}
                            <h2 className={`text-xl md:text-3xl font-display font-bold ${isAskingQuestion ? 'text-indigo-300' : 'text-white'} leading-tight drop-shadow-md max-w-4xl mx-auto`}>
                                {isAskingQuestion ? '🎤 Asking...' : `"${questions[currentQuestion]}"`}
                            </h2>
                        </div>
                    </div>

                    {/* User Video Overlay (PiP) */}
                    <div className="absolute bottom-24 right-6 w-48 h-36 bg-slate-800 rounded-2xl border-2 border-slate-700 shadow-xl overflow-hidden z-20">
                        {isVideoOn ? (
                            <div className="w-full h-full bg-slate-700 flex items-center justify-center">
                                <UserVideoMock />
                            </div>
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-slate-800">
                                <div className="w-12 h-12 rounded-full bg-slate-600 flex items-center justify-center">
                                    <span className="font-bold text-white">YOU</span>
                                </div>
                            </div>
                        )}
                        <div className="absolute bottom-2 left-2 flex gap-1">
                            {!isMicOn && <div className="bg-red-500/80 p-1 rounded-md"><MicOff className="w-3 h-3 text-white" /></div>}
                        </div>
                    </div>

                    {/* Answer Input Area */}
                    <div className="absolute top-24 left-6 right-72 bottom-24 flex flex-col gap-4">
                        <textarea
                            value={userAnswers[currentQuestion] || ''}
                            onChange={(e) => {
                                const newAnswers = [...userAnswers];
                                newAnswers[currentQuestion] = e.target.value;
                                setUserAnswers(newAnswers);
                            }}
                            placeholder="Type your answer here or speak (mocking speech-to-text)..."
                            className="flex-1 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-white text-lg resize-none outline-none focus:border-indigo/50 transition-colors"
                        />
                    </div>

                    {/* Controls Bar */}
                    <div className="h-20 bg-slate-950 border-t border-slate-800 flex items-center justify-center gap-4 px-6 z-30">
                        {isAnalyzing ? (
                            <div className="flex items-center gap-3 text-indigo-400 font-bold">
                                <RefreshCcw className="w-5 h-5 animate-spin" /> AI is analyzing your response...
                            </div>
                        ) : (
                            <>
                                <Button
                                    variant="secondary"
                                    size="icon"
                                    className={`rounded-full w-12 h-12 ${!isMicOn ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
                                    onClick={() => setIsMicOn(!isMicOn)}
                                >
                                    {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                                </Button>
                                <Button
                                    variant="secondary"
                                    size="icon"
                                    className={`rounded-full w-12 h-12 ${!isVideoOn ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
                                    onClick={() => setIsVideoOn(!isVideoOn)}
                                >
                                    {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                                </Button>

                                <Button
                                    className="bg-red-600 hover:bg-red-700 text-white rounded-full px-8 h-12 font-bold ml-4"
                                    onClick={() => setSessionActive(false)}
                                >
                                    <PhoneOff className="w-5 h-5 mr-2" /> End Call
                                </Button>

                                <div className="w-[1px] h-8 bg-slate-800 mx-2" />

                                <Button
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-6 h-12 font-bold"
                                    onClick={handleNext}
                                    disabled={!userAnswers[currentQuestion]?.trim()}
                                >
                                    {currentQuestion === questions.length - 1 ? 'Finish' : 'Next'} <ChevronRight className="w-5 h-5 ml-2" />
                                </Button>
                            </>
                        )}
                    </div>

                    {/* Hints Drawer */}
                    <div className="absolute top-20 right-6 w-64 bg-slate-900/90 backdrop-blur-md border border-white/10 p-4 rounded-2xl md:block hidden">
                        <h3 className="font-bold text-white text-sm mb-2 flex items-center gap-2">
                            <Zap className="w-4 h-4 text-emerald-400" /> AI Hints
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                            Try to incorporate the <span className="text-emerald-400 font-bold">STAR method</span> in your response.
                        </p>
                    </div>

                </motion.div>
            ) : results && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6"
                >
                    <div className="glass-card p-8 bg-gradient-to-br from-indigo to-purple text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
                        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                            <div className="space-y-2">
                                <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">INTERVIEW PERFORMANCE REVIEW</Badge>
                                <h2 className="text-4xl font-bold">Well done, Bhavesh!</h2>
                                <p className="text-indigo-100 italic">"Your technical depth is impressive. With focus on delivery speed, you'll be unstoppable."</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="text-center bg-white/10 p-4 rounded-3xl backdrop-blur-md border border-white/20 min-w-[120px]">
                                    <p className="text-[10px] opacity-70 font-bold uppercase tracking-wider mb-1">Impact Score</p>
                                    <p className="text-3xl font-bold">{results.confidence + 5}</p>
                                </div>
                                <div className="text-center bg-white/10 p-4 rounded-3xl backdrop-blur-md border border-white/20 min-w-[120px]">
                                    <p className="text-[10px] opacity-70 font-bold uppercase tracking-wider mb-1">Keywords</p>
                                    <p className="text-3xl font-bold">{results.keywords}%</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 glass-card p-8 space-y-8">
                            <div>
                                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                    <Sparkles className="w-5 h-5 text-indigo" />
                                    AI Coach Feedback
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">{results.feedback}</p>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-8">
                                <div>
                                    <h4 className="font-bold text-emerald flex items-center gap-2 mb-4">
                                        <CheckCircle2 className="w-5 h-5" /> Key Strengths
                                    </h4>
                                    <ul className="space-y-3">
                                        {results.strengths.map((s: string, i: number) => (
                                            <li key={i} className="text-sm flex items-center gap-2 bg-emerald/5 p-3 rounded-xl text-emerald-900 font-medium">
                                                {s}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-bold text-destructive flex items-center gap-2 mb-4">
                                        <XCircle className="w-5 h-5" /> For Improvement
                                    </h4>
                                    <ul className="space-y-3">
                                        {results.weaknesses.map((w: string, i: number) => (
                                            <li key={i} className="text-sm flex items-center gap-2 bg-destructive/5 p-3 rounded-xl text-destructive-900 font-medium">
                                                {w}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="glass-card p-6">
                                <h3 className="font-bold mb-6 flex items-center gap-2">
                                    <MessageSquare className="w-5 h-5 text-indigo" />
                                    Session Metrics
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between text-xs font-bold mb-2">
                                            <span>CONFIDENCE</span>
                                            <span className="text-indigo">{results.confidence}%</span>
                                        </div>
                                        <Progress value={results.confidence} className="h-2" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs font-bold mb-2">
                                            <span>CLARITY</span>
                                            <span className="text-indigo">{results.clarity}%</span>
                                        </div>
                                        <Progress value={results.clarity} className="h-2" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs font-bold mb-2">
                                            <span>ENTHUSIASM</span>
                                            <span className="text-indigo">88%</span>
                                        </div>
                                        <Progress value={88} className="h-2" />
                                    </div>
                                </div>
                            </div>

                            <Button onClick={startSession} className="w-full bg-indigo text-white rounded-2xl h-14 font-bold gap-2">
                                <RefreshCcw className="w-5 h-5" />
                                Retake Interview
                            </Button>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}

const UserVideoMock = () => (
    <div className="w-full h-full relative overflow-hidden bg-slate-200">
        <svg viewBox="0 0 200 200" className="w-full h-full opacity-50">
            <circle cx="100" cy="80" r="40" fill="currentColor" className="text-slate-400" />
            <path d="M 20 200 Q 100 100 180 200" fill="currentColor" className="text-slate-400" />
        </svg>
    </div>
);
