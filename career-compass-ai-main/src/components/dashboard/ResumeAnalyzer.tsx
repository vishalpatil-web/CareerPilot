import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Upload, CheckCircle, AlertCircle, Sparkles, Wand2, Download, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

export default function ResumeAnalyzer() {
    const [file, setFile] = useState<File | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [showResults, setShowResults] = useState(false);

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            setFile(e.target.files[0]);
            setIsAnalyzing(true);
            setTimeout(() => {
                setIsAnalyzing(false);
                setShowResults(true);
            }, 3000);
        }
    };

    const results = {
        score: 72,
        atsCompatibility: 'High',
        positives: [
            'Strong use of action verbs',
            'Clear contact information',
            'Consistent formatting',
            'Proper use of keywords for React'
        ],
        improvements: [
            'Quantify your achievements (e.g., "Increased sales by 20%")',
            'Add a summary section to highlight your unique value',
            'Include more cloud-related keywords (AWS, Azure)',
            'Skills section is a bit cluttered'
        ],
        suggestions: [
            { original: "Responsible for developing web applications using React.", optimized: "Engineered scalable web architectures using React and Redux, improving load speeds by 35% across 5 production apps." },
            { original: "Worked in a team to build features.", optimized: "Collaborated with cross-functional teams of 8+ in an Agile environment to deliver mission-critical features ahead of schedule." }
        ]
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
                    className="glass-card p-12 text-center border-2 border-dashed border-border hover:border-indigo/50 transition-all cursor-pointer relative overflow-hidden"
                >
                    {isAnalyzing ? (
                        <div className="space-y-6 py-8">
                            <div className="flex justify-center">
                                <div className="w-20 h-20 rounded-2xl bg-indigo/10 flex items-center justify-center relative">
                                    <FileText className="w-10 h-10 text-indigo" />
                                    <motion.div
                                        className="absolute inset-0 border-4 border-indigo border-t-transparent rounded-2xl"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                    />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Analyzing Resume...</h3>
                                <p className="text-muted-foreground">Our AI is checking for formatting, keywords, and ATS compatibility.</p>
                            </div>
                            <div className="max-w-xs mx-auto">
                                <Progress value={65} className="h-2" />
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6 py-8">
                            <div className="flex justify-center">
                                <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center">
                                    <Upload className="w-8 h-8 text-muted-foreground" />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Click to Upload or Drag & Drop</h3>
                                <p className="text-muted-foreground">Supports PDF, DOCX (Max 10MB)</p>
                            </div>
                            <input
                                type="file"
                                className="absolute inset-0 opacity-0 cursor-pointer"
                                onChange={handleUpload}
                                accept=".pdf,.doc,.docx"
                            />
                            <Button size="lg" className="bg-indigo text-white px-8 rounded-xl">Select File</Button>
                        </div>
                    )}
                </motion.div>
            ) : (
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Main Results */}
                    <div className="lg:col-span-2 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card p-8"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-2xl font-bold mb-1">Resume Insights</h2>
                                    <p className="text-muted-foreground text-sm">Last analyzed {new Date().toLocaleDateString()}</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Button variant="outline" size="sm" onClick={() => setShowResults(false)}>Re-upload</Button>
                                    <Button size="sm" className="bg-indigo text-white">
                                        <Download className="w-4 h-4 mr-2" /> Export PDF
                                    </Button>
                                </div>
                            </div>

                            <div className="space-y-8">
                                {/* Score Section */}
                                <div className="grid md:grid-cols-2 gap-8 items-center bg-secondary/20 p-6 rounded-2xl">
                                    <div className="flex items-center gap-6">
                                        <div className="relative w-24 h-24 shrink-0">
                                            <svg className="w-24 h-24 -rotate-90">
                                                <circle cx="48" cy="48" r="42" fill="none" stroke="hsl(var(--secondary))" strokeWidth="8" />
                                                <motion.circle
                                                    cx="48" cy="48" r="42" fill="none"
                                                    stroke="hsl(var(--indigo))" strokeWidth="8"
                                                    strokeDasharray="263.8"
                                                    initial={{ strokeDashoffset: 263.8 }}
                                                    animate={{ strokeDashoffset: 263.8 * (1 - results.score / 100) }}
                                                    transition={{ duration: 1, delay: 0.5 }}
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <span className="font-bold text-2xl">{results.score}</span>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="font-bold text-lg mb-1">Career Impact Score</p>
                                            <p className="text-sm text-muted-foreground leading-snug">
                                                Your resume is stronger than 72% of other candidates in your field.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">ATS Compatibility</span>
                                            <span className="font-semibold text-emerald">{results.atsCompatibility}</span>
                                        </div>
                                        <Progress value={85} className="h-1.5" />
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Keyword Density</span>
                                            <span className="font-semibold text-amber-500">65%</span>
                                        </div>
                                        <Progress value={65} className="h-1.5" />
                                    </div>
                                </div>

                                {/* AI Rewriting */}
                                <div>
                                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                        <Wand2 className="w-5 h-5 text-indigo" />
                                        AI Smart Rewrites
                                    </h3>
                                    <div className="space-y-4">
                                        {results.suggestions.map((s, i) => (
                                            <div key={i} className="p-4 rounded-xl border border-border bg-white/50 space-y-3">
                                                <div className="flex items-start gap-3">
                                                    <Badge variant="outline" className="text-[10px] uppercase shrink-0 mt-1">Original</Badge>
                                                    <p className="text-sm text-muted-foreground italic">"{s.original}"</p>
                                                </div>
                                                <div className="flex items-start gap-3">
                                                    <Badge className="bg-emerald/10 text-emerald border-emerald/20 text-[10px] uppercase shrink-0 mt-1">Optimized</Badge>
                                                    <p className="text-sm font-medium">"{s.optimized}"</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <Button variant="secondary" className="w-full mt-4 text-indigo">
                                        <Sparkles className="w-4 h-4 mr-2" /> Rewrite All Achievements with AI
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebars */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card p-6"
                        >
                            <h3 className="font-bold text-lg mb-4 text-emerald flex items-center gap-2">
                                <CheckCircle className="w-5 h-5" />
                                What's Working
                            </h3>
                            <ul className="space-y-3">
                                {results.positives.map((p, i) => (
                                    <li key={i} className="text-sm flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald shrink-0 mt-1.5" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="glass-card p-6 border-amber-500/10"
                        >
                            <h3 className="font-bold text-lg mb-4 text-amber-600 flex items-center gap-2">
                                <AlertCircle className="w-5 h-5" />
                                Areas for Improvement
                            </h3>
                            <ul className="space-y-3">
                                {results.improvements.map((im, i) => (
                                    <li key={i} className="text-sm flex items-start gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                                        {im}
                                    </li>
                                ))}
                            </ul>
                            <Button size="sm" className="w-full mt-6 bg-amber-500 hover:bg-amber-600 text-white rounded-lg">
                                Fix All Issues
                            </Button>
                        </motion.div>
                    </div>
                </div>
            )}
        </div>
    );
}
