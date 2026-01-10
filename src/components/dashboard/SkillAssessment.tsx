import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Award, TrendingUp, Target, CheckCircle2, Circle, Lock, Unlock, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface Skill {
    name: string;
    level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    proficiency: number;
    yearsExp: number;
    endorsed: number;
}

export default function SkillAssessment() {
    const [skills, setSkills] = useState<Skill[]>([
        { name: 'React', level: 'advanced', proficiency: 85, yearsExp: 3, endorsed: 24 },
        { name: 'TypeScript', level: 'advanced', proficiency: 80, yearsExp: 2, endorsed: 18 },
        { name: 'Tailwind CSS', level: 'advanced', proficiency: 90, yearsExp: 2, endorsed: 16 },
        { name: 'Next.js', level: 'intermediate', proficiency: 70, yearsExp: 1.5, endorsed: 12 },
        { name: 'Node.js', level: 'intermediate', proficiency: 65, yearsExp: 1, endorsed: 8 },
    ]);

    const [recommendedSkills] = useState([
        { name: 'System Design', difficulty: 'hard', roi: 'Very High', timeToMastery: '8-12 weeks', reason: 'Critical for senior roles' },
        { name: 'Web Performance', difficulty: 'medium', roi: 'High', timeToMastery: '4-6 weeks', reason: 'Rare skill, high value' },
        { name: 'Testing (Jest/Cypress)', difficulty: 'medium', roi: 'High', timeToMastery: '3-4 weeks', reason: 'Expected in strong candidates' },
        { name: 'GraphQL', difficulty: 'medium', roi: 'Medium', timeToMastery: '4-6 weeks', reason: 'Modern full-stack skill' },
    ]);

    const [showAssessment, setShowAssessment] = useState(false);
    const [assessmentScore, setAssessmentScore] = useState<number | null>(null);

    const handleQuickAssessment = async () => {
        setShowAssessment(true);
        // Simulate assessment
        await new Promise(resolve => setTimeout(resolve, 2000));
        setAssessmentScore(78);
    };

    const getColorForLevel = (level: string) => {
        switch (level) {
            case 'beginner': return 'bg-amber-500/20 text-amber-700 border-amber-200';
            case 'intermediate': return 'bg-blue-500/20 text-blue-700 border-blue-200';
            case 'advanced': return 'bg-purple-500/20 text-purple-700 border-purple-200';
            case 'expert': return 'bg-emerald-500/20 text-emerald-700 border-emerald-200';
            default: return '';
        }
    };

    return (
        <div className="space-y-6 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="font-display text-2xl lg:text-3xl font-bold mb-2">Skill Assessment</h1>
                    <p className="text-muted-foreground">Evaluate your skills and get AI-powered recommendations</p>
                </div>
                <Button
                    onClick={handleQuickAssessment}
                    className="bg-indigo text-white rounded-xl gap-2"
                >
                    <Zap className="w-4 h-4" />
                    {assessmentScore ? 'Re-assess' : 'Quick Assessment'}
                </Button>
            </div>

            {/* Assessment Result Modal */}
            <AnimatePresence>
                {showAssessment && assessmentScore && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    >
                        <div className="absolute inset-0 bg-black/50" onClick={() => setShowAssessment(false)} />
                        <motion.div className="glass-card p-8 relative z-10 max-w-md w-full">
                            <h2 className="text-2xl font-bold mb-4">Assessment Complete! 🎉</h2>
                            <div className="relative w-32 h-32 mx-auto mb-6">
                                <svg className="w-32 h-32 -rotate-90">
                                    <circle cx="64" cy="64" r="56" fill="none" stroke="hsl(var(--secondary))" strokeWidth="8" />
                                    <motion.circle
                                        cx="64" cy="64" r="56" fill="none"
                                        stroke="hsl(var(--indigo))" strokeWidth="8"
                                        strokeDasharray="351.9"
                                        initial={{ strokeDashoffset: 351.9 }}
                                        animate={{ strokeDashoffset: 351.9 * (1 - assessmentScore / 100) }}
                                        transition={{ duration: 1 }}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="font-display text-3xl font-bold">{assessmentScore}</span>
                                </div>
                            </div>
                            <p className="text-center text-muted-foreground mb-6">
                                You're in the <span className="font-bold text-indigo">top 15%</span> of developers your level!
                            </p>
                            <div className="space-y-2 mb-6">
                                <p className="text-sm font-bold">Quick Insights:</p>
                                <ul className="text-sm space-y-1 text-muted-foreground">
                                    <li>✅ Strong foundation in React & TypeScript</li>
                                    <li>⚠️ Missing system design (critical for senior roles)</li>
                                    <li>💡 Learn Web Performance for +10 points</li>
                                </ul>
                            </div>
                            <Button
                                onClick={() => setShowAssessment(false)}
                                className="w-full bg-indigo text-white"
                            >
                                View Recommendations
                            </Button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Current Skills */}
            <div className="glass-card p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-indigo" />
                    Your Skills
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                    {skills.map((skill, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-4 rounded-xl bg-secondary/50 border border-border"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="font-bold">{skill.name}</h3>
                                <Badge className={`${getColorForLevel(skill.level)}`}>
                                    {skill.level.charAt(0).toUpperCase() + skill.level.slice(1)}
                                </Badge>
                            </div>
                            <Progress value={skill.proficiency} className="mb-2" />
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>{skill.yearsExp} yrs exp</span>
                                <span>{skill.endorsed} endorsements</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Recommended Skills */}
            <div className="glass-card p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple" />
                    Recommended Skills to Learn
                </h2>
                <div className="space-y-3">
                    {recommendedSkills.map((skill, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-4 rounded-xl border border-border bg-gradient-to-r from-purple-500/5 to-indigo-500/5 hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-indigo-500/10 transition-all cursor-pointer group"
                        >
                            <div className="flex items-start justify-between mb-2">
                                <div className="flex-1">
                                    <h3 className="font-bold group-hover:text-indigo transition-colors">{skill.name}</h3>
                                    <p className="text-sm text-muted-foreground">{skill.reason}</p>
                                </div>
                                <Badge variant="outline" className="text-purple border-purple/20">
                                    ROI: {skill.roi}
                                </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span>⏱️ {skill.timeToMastery}</span>
                                <span>📊 Difficulty: {skill.difficulty}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
                <Button variant="secondary" className="w-full mt-4 text-indigo">
                    <Target className="w-4 h-4 mr-2" />
                    Generate 90-Day Learning Plan
                </Button>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-4 text-center"
                >
                    <div className="text-3xl font-bold text-indigo mb-1">5</div>
                    <p className="text-sm text-muted-foreground">Core Skills</p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card p-4 text-center"
                >
                    <div className="text-3xl font-bold text-purple mb-1">4</div>
                    <p className="text-sm text-muted-foreground">To Learn</p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card p-4 text-center"
                >
                    <div className="text-3xl font-bold text-emerald mb-1">78%</div>
                    <p className="text-sm text-muted-foreground">Career Ready</p>
                </motion.div>
            </div>
        </div>
    );
}
