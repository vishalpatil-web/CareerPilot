import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Upload, CheckCircle, AlertCircle, Sparkles, Wand2, Download, Search, Copy, Check, Zap, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface AnalysisResults {
    score: number;
    atsCompatibility: string;
    positives: string[];
    improvements: string[];
    suggestions: Array<{ original: string; optimized: string }>;
    rawAnalysis?: string;
}

// Mock resume analysis results
const getMockAnalysisResults = (fileName: string): AnalysisResults => {
    return {
        score: 76,
        atsCompatibility: 'High',
        positives: [
            'Clear formatting and readable layout',
            'Strong technical skills section with relevant technologies',
            'Good use of quantifiable achievements and metrics'
        ],
        improvements: [
            'Add more action verbs to job descriptions',
            'Include certifications and achievements section',
            'Improve ATS compatibility by removing graphics'
        ],
        suggestions: [
            {
                original: 'Worked on various projects',
                optimized: 'Led development of 5+ full-stack applications, increasing team productivity by 30%'
            },
            {
                original: 'Responsible for bug fixes',
                optimized: 'Resolved critical production bugs, reducing downtime by 40% through proactive monitoring'
            },
            {
                original: 'Good team player',
                optimized: 'Collaborated with cross-functional teams to deliver projects 2 weeks ahead of schedule'
            }
        ],
        rawAnalysis: `Resume Analysis for ${fileName}:

Score: 76/100
ATS Compatibility: High
Keyword Density: 65%

Strengths:
✓ Clear formatting and readable layout
✓ Strong technical skills section with relevant technologies
✓ Good use of quantifiable achievements and metrics

Areas for Improvement:
→ Add more action verbs to job descriptions
→ Include certifications and achievements section
→ Improve ATS compatibility by removing graphics

Recommendations:
1. Use power words like "Developed", "Led", "Designed" instead of "Worked on"
2. Add metrics and numbers to every achievement
3. Tailor keywords to match job description
4. Include professional certifications prominently
5. Keep to one page unless 5+ years experience`
    };
};

export default function ResumeAnalyzer() {
    const [file, setFile] = useState<File | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [results, setResults] = useState<AnalysisResults | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [isDragOver, setIsDragOver] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [analysisProgress, setAnalysisProgress] = useState(0);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            processFile(e.target.files[0]);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
        if (e.dataTransfer.files?.[0]) {
            processFile(e.dataTransfer.files[0]);
        }
    };

    const processFile = (uploadedFile: File) => {
        // Validate file type
        const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
        if (!validTypes.includes(uploadedFile.type)) {
            setError('Invalid file type. Please upload PDF, DOCX, DOC, or TXT files.');
            return;
        }

        // Validate file size (max 10MB)
        if (uploadedFile.size > 10 * 1024 * 1024) {
            setError('File size exceeds 10MB limit. Please choose a smaller file.');
            return;
        }

        setFile(uploadedFile);
        setIsAnalyzing(true);
        setError(null);
        setAnalysisProgress(0);

        // Simulate progress
        const progressInterval = setInterval(() => {
            setAnalysisProgress(prev => {
                if (prev >= 90) {
                    clearInterval(progressInterval);
                    return prev;
                }
                return prev + Math.random() * 30;
            });
        }, 300);

        // Simulate analysis delay
        setTimeout(async () => {
            clearInterval(progressInterval);
            setAnalysisProgress(100);
            
            // Get mock results
            const mockResults = getMockAnalysisResults(uploadedFile.name);
            
            setTimeout(() => {
                setResults(mockResults);
                setShowResults(true);
                setIsAnalyzing(false);
            }, 500);
        }, 2500);
    };

    const handleCopy = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="font-display text-2xl lg:text-3xl font-bold mb-2">Resume Analyzer AI</h1>
                    <p className="text-muted-foreground">Upload your resume to get an AI-powered score and optimization tips.</p>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple/10 border border-purple/20">
                    <FileText className="w-4 h-4 text-purple" />
                    <span className="text-sm font-medium text-purple">ATS Check Enabled</span>
                </div>
            </div>

            {!showResults ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`glass-card p-12 text-center border-2 transition-all duration-300 relative overflow-hidden ${
                        isDragOver 
                            ? 'border-indigo/70 bg-indigo/5 scale-[1.02]' 
                            : 'border-dashed border-border hover:border-indigo/50'
                    } ${isAnalyzing ? 'cursor-wait' : 'cursor-pointer'}`}
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo/10 to-purple/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    {isAnalyzing ? (
                        <motion.div className="space-y-6 py-8 relative z-10">
                            <motion.div 
                                className="flex justify-center"
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo/20 to-purple/20 flex items-center justify-center relative">
                                    <FileText className="w-10 h-10 text-indigo" />
                                    <motion.div
                                        className="absolute inset-0 border-4 border-transparent border-t-indigo border-r-purple rounded-2xl"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                    />
                                </div>
                            </motion.div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Analyzing Resume...</h3>
                                <p className="text-muted-foreground">Our AI is checking formatting, keywords, and ATS compatibility.</p>
                                {file && <p className="text-sm text-indigo mt-3 font-medium">📄 {file.name}</p>}
                            </div>
                            <div className="max-w-xs mx-auto space-y-2">
                                <motion.div
                                    className="h-2 bg-secondary rounded-full overflow-hidden"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-indigo to-purple rounded-full"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${analysisProgress}%` }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </motion.div>
                                <p className="text-xs text-muted-foreground">{Math.round(analysisProgress)}% complete</p>
                            </div>
                        </motion.div>
                    ) : (
                        <div className="space-y-6 py-8 relative z-10">
                            {error && (
                                <motion.div 
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mb-4 p-4 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-sm flex items-start gap-3 max-w-md mx-auto"
                                >
                                    <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                    <div className="flex-1 text-left">
                                        {error}
                                    </div>
                                    <button 
                                        onClick={() => setError(null)}
                                        className="text-destructive/60 hover:text-destructive font-bold flex-shrink-0"
                                        aria-label="Close error"
                                    >
                                        ✕
                                    </button>
                                </motion.div>
                            )}
                            <motion.div
                                animate={isDragOver ? { scale: 1.1 } : { scale: 1 }}
                                className="flex justify-center"
                            >
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo/20 to-purple/20 flex items-center justify-center">
                                    <Upload className="w-8 h-8 text-indigo" />
                                </div>
                            </motion.div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">
                                    {isDragOver ? '📂 Drop your resume here' : 'Click to Upload or Drag & Drop'}
                                </h3>
                                <p className="text-muted-foreground">Supports PDF, DOCX, DOC, TXT (Max 10MB)</p>
                                {file && !error && <p className="text-sm text-emerald mt-3 font-medium">✓ {file.name} ready</p>}
                            </div>
                            <input
                                ref={fileInputRef}
                                type="file"
                                className="absolute inset-0 opacity-0 cursor-pointer"
                                onChange={handleUpload}
                                accept=".pdf,.doc,.docx,.txt"
                                aria-label="Upload resume file"
                            />
                            <Button 
                                size="lg" 
                                className="bg-gradient-to-r from-indigo to-purple text-white px-8 rounded-xl font-semibold hover:shadow-glow-lg transition-all" 
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <Upload className="w-5 h-5 mr-2" />
                                Select File
                            </Button>
                            <p className="text-xs text-muted-foreground">Pro tip: ATS-compatible resumes get 3x more callbacks!</p>
                        </div>
                    )}
                </motion.div>
            ) : results ? (
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Main Results */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Header with Score */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-card p-8 bg-gradient-to-br from-indigo/10 to-purple/10 border-indigo/20"
                        >
                            <div className="flex items-start justify-between mb-8">
                                <div>
                                    <h2 className="text-2xl font-bold mb-1">Resume Analysis Complete</h2>
                                    <p className="text-muted-foreground text-sm">Last analyzed {new Date().toLocaleDateString()}</p>
                                </div>
                                <div className="flex gap-3">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setShowResults(false)}
                                        className="px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-all text-sm font-medium"
                                    >
                                        Re-upload
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="px-4 py-2 rounded-lg bg-indigo text-white hover:bg-indigo/90 transition-all text-sm font-medium flex items-center gap-2"
                                    >
                                        <Download className="w-4 h-4" /> Export PDF
                                    </motion.button>
                                </div>
                            </div>

                            {/* Score Circle */}
                            <div className="grid md:grid-cols-2 gap-8 items-center">
                                <motion.div 
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.2, type: 'spring' }}
                                    className="flex items-center gap-6"
                                >
                                    <div className="relative w-32 h-32 shrink-0">
                                        <svg className="w-32 h-32 -rotate-90 drop-shadow-lg">
                                            <defs>
                                                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                    <stop offset="0%" stopColor="hsl(var(--indigo))" />
                                                    <stop offset="100%" stopColor="hsl(var(--purple))" />
                                                </linearGradient>
                                            </defs>
                                            <circle cx="64" cy="64" r="58" fill="none" stroke="hsl(var(--secondary))" strokeWidth="8" />
                                            <motion.circle
                                                cx="64" cy="64" r="58" fill="none"
                                                stroke="url(#scoreGradient)" strokeWidth="8"
                                                strokeDasharray="364"
                                                initial={{ strokeDashoffset: 364 }}
                                                animate={{ strokeDashoffset: 364 * (1 - results.score / 100) }}
                                                transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="text-center">
                                                <div className="font-bold text-3xl text-indigo">{results.score}</div>
                                                <div className="text-[10px] text-muted-foreground font-semibold uppercase">Score</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-bold text-lg mb-2">Career Impact Score</p>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            Your resume is stronger than <span className="font-semibold text-indigo">{results.score}%</span> of other candidates in your field. Keep pushing!
                                        </p>
                                        <motion.div
                                            animate={{ y: [0, -2, 0] }}
                                            transition={{ repeat: Infinity, duration: 2 }}
                                            className="mt-3"
                                        >
                                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald/10 text-emerald text-xs font-semibold">
                                                <TrendingUp className="w-3 h-3" /> Strong candidate profile
                                            </span>
                                        </motion.div>
                                    </div>
                                </motion.div>

                                <motion.div 
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="space-y-6"
                                >
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-semibold">ATS Compatibility</span>
                                            <motion.span 
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 0.6 }}
                                                className="font-bold text-emerald flex items-center gap-1"
                                            >
                                                <CheckCircle className="w-4 h-4" /> {results.atsCompatibility}
                                            </motion.span>
                                        </div>
                                        <motion.div 
                                            className="h-2 bg-secondary rounded-full overflow-hidden"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                        >
                                            <motion.div
                                                className="h-full bg-gradient-to-r from-emerald to-teal rounded-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: '85%' }}
                                                transition={{ delay: 0.7, duration: 1 }}
                                            />
                                        </motion.div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-semibold">Keyword Density</span>
                                            <motion.span 
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 0.8 }}
                                                className="font-bold text-amber-500"
                                            >
                                                65%
                                            </motion.span>
                                        </div>
                                        <motion.div 
                                            className="h-2 bg-secondary rounded-full overflow-hidden"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                        >
                                            <motion.div
                                                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: '65%' }}
                                                transition={{ delay: 0.9, duration: 1 }}
                                            />
                                        </motion.div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* AI Rewrites */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="glass-card p-8"
                        >
                            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                                <div className="p-2 rounded-lg bg-gradient-to-br from-indigo/20 to-purple/20">
                                    <Wand2 className="w-5 h-5 text-indigo" />
                                </div>
                                AI Smart Rewrites
                                <span className="ml-auto text-xs font-semibold text-muted-foreground bg-secondary/50 px-2 py-1 rounded-full">{results.suggestions.length} suggestions</span>
                            </h3>
                            <div className="space-y-4">
                                {results.suggestions.map((s, i) => (
                                    <motion.div 
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.2 + i * 0.1 }}
                                        whileHover={{ scale: 1.02 }}
                                        className="p-5 rounded-xl border border-border bg-gradient-to-br from-white/50 to-white/30 dark:from-slate-900/50 dark:to-slate-900/30 hover:border-indigo/30 transition-all group cursor-pointer"
                                    >
                                        <div className="space-y-4">
                                            <div className="flex items-start gap-3 justify-between">
                                                <div className="flex items-start gap-3 flex-1">
                                                    <motion.div
                                                        whileHover={{ scale: 1.1 }}
                                                        className="flex-shrink-0 mt-1"
                                                    >
                                                        <Badge variant="outline" className="text-[10px] uppercase font-bold">Original</Badge>
                                                    </motion.div>
                                                    <p className="text-sm text-muted-foreground italic">"{s.original}"</p>
                                                </div>
                                                <motion.button
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                    onClick={() => handleCopy(s.original, `orig-${i}`)}
                                                    className="text-muted-foreground hover:text-indigo transition-colors flex-shrink-0"
                                                    title="Copy original"
                                                    aria-label="Copy original text"
                                                >
                                                    {copiedId === `orig-${i}` ? <Check className="w-4 h-4 text-emerald" /> : <Copy className="w-4 h-4" />}
                                                </motion.button>
                                            </div>
                                            <div className="flex items-start gap-3 justify-between">
                                                <div className="flex items-start gap-3 flex-1">
                                                    <motion.div
                                                        whileHover={{ scale: 1.1 }}
                                                        className="flex-shrink-0 mt-1"
                                                    >
                                                        <Badge className="bg-emerald/10 text-emerald border-emerald/20 text-[10px] uppercase font-bold">Optimized</Badge>
                                                    </motion.div>
                                                    <p className="text-sm font-medium group-hover:text-indigo transition-colors">"{s.optimized}"</p>
                                                </div>
                                                <motion.button
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                    onClick={() => handleCopy(s.optimized, `opt-${i}`)}
                                                    className="text-muted-foreground hover:text-emerald transition-colors flex-shrink-0"
                                                    title="Copy optimized"
                                                    aria-label="Copy optimized text"
                                                >
                                                    {copiedId === `opt-${i}` ? <Check className="w-4 h-4 text-emerald" /> : <Copy className="w-4 h-4" />}
                                                </motion.button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo/10 to-purple/10 border border-indigo/20 hover:border-indigo/40 text-indigo font-semibold flex items-center justify-center gap-2 transition-all group"
                            >
                                <Sparkles className="w-4 h-4 group-hover:animate-spin transition-transform" />
                                Rewrite All Achievements with AI
                            </motion.button>
                        </motion.div>
                    </div>

                    {/* Sidebars */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card p-6 border-emerald/20 bg-emerald/5"
                        >
                            <h3 className="font-bold text-lg mb-4 text-emerald flex items-center gap-2">
                                <CheckCircle className="w-5 h-5" />
                                What's Working
                            </h3>
                            <ul className="space-y-3">
                                {results.positives.map((p, i) => (
                                    <motion.li 
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.5 + i * 0.1 }}
                                        whileHover={{ x: 5 }}
                                        className="text-sm flex items-start gap-3 p-2 rounded-lg hover:bg-emerald/10 transition-colors"
                                    >
                                        <span className="w-2 h-2 rounded-full bg-emerald shrink-0 mt-1.5" />
                                        <span>{p}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="glass-card p-6 border-amber-500/20 bg-amber-500/5"
                        >
                            <h3 className="font-bold text-lg mb-4 text-amber-600 flex items-center gap-2">
                                <AlertCircle className="w-5 h-5" />
                                Areas for Improvement
                            </h3>
                            <ul className="space-y-3">
                                {results.improvements.map((im, i) => (
                                    <motion.li 
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.6 + i * 0.1 }}
                                        whileHover={{ x: 5 }}
                                        className="text-sm flex items-start gap-3 p-2 rounded-lg hover:bg-amber-500/10 transition-colors"
                                    >
                                        <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                                        <span>{im}</span>
                                    </motion.li>
                                ))}
                            </ul>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full mt-6 px-4 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2 group"
                            >
                                <Zap className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                Fix All Issues
                            </motion.button>
                        </motion.div>
                    </div>
                </div>
            ) : null}
        </div>
    );
}
