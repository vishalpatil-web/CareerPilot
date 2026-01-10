import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Briefcase,
    Target,
    BookOpen,
    Send,
    ArrowUpRight,
    ChevronRight,
    MessageCircle,
    Award,
    Zap,
    Brain,
    Layout
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import LogoCarousel from './LogoCarousel';
import { useDashboardLayout } from '@/context/DashboardLayoutContext';
import CustomizeLayoutModal from './CustomizeLayoutModal';
import DailyStreakWidget from './DailyStreakWidget';

const salaryData = [
    { month: 'Jan', value: 65000 },
    { month: 'Feb', value: 68000 },
    { month: 'Mar', value: 72000 },
    { month: 'Apr', value: 75000 },
    { month: 'May', value: 78000 },
    { month: 'Jun', value: 82000 },
];

const recommendedJobs = [
    {
        title: 'Frontend Developer',
        company: 'TechCorp',
        match: 94,
        salary: '₹ 8L - 12L',
        location: 'Remote',
        skills: ['React', 'TypeScript', 'CSS']
    },
    {
        title: 'Full Stack Engineer',
        company: 'StartupXYZ',
        match: 89,
        salary: '₹ 10L - 15L',
        location: 'Hybrid',
        skills: ['Node.js', 'React', 'PostgreSQL']
    },
];

export default function MainDashboard({ userName = 'Bhavesh' }: { userName?: string }) {
    const [showELI5, setShowELI5] = useState(false);
    const [customizeOpen, setCustomizeOpen] = useState(false);
    const { visibleWidgets } = useDashboardLayout();

    return (
        <div className="space-y-6">
            <CustomizeLayoutModal open={customizeOpen} onClose={() => setCustomizeOpen(false)} />

            {/* Welcome Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 bg-primary/10 border-primary/10 shadow-sm"
            >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                        <h1 className="font-display text-2xl lg:text-3xl font-bold mb-2 text-foreground">
                            Welcome back, {userName}! 👋
                        </h1>
                        <p className="text-muted-foreground">
                            You're making great progress towards your goal of becoming a <span className="text-primary font-bold italic">Senior Developer</span>.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button variant="outline" onClick={() => setCustomizeOpen(true)} className="gap-2">
                            <Layout className="w-4 h-4" />
                            Customize
                        </Button>
                        <div className="glass-card p-4 flex items-center gap-4 border-primary/10 bg-card/80 backdrop-blur-sm shadow-sm">
                            <div className="relative w-16 h-16">
                                <svg className="w-16 h-16 -rotate-90">
                                    <circle cx="32" cy="32" r="28" fill="none" stroke="hsl(var(--muted))" strokeWidth="6" />
                                    <circle
                                        cx="32" cy="32" r="28" fill="none"
                                        stroke="hsl(var(--primary))" strokeWidth="6"
                                        strokeDasharray={`${87 * 1.76} 176`}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center font-bold text-lg text-primary">87</div>
                            </div>
                            <div>
                                <p className="font-bold text-sm text-foreground">Career Fit Score</p>
                                <p className="text-xs text-muted-foreground">Top 15% in your hub</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Stats Grid */}
            {visibleWidgets.stats && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { label: 'Job Matches', value: '24', change: '+5 today', icon: Briefcase, color: 'bg-primary/20 text-primary' },
                        { label: 'Skills Matched', value: '18/25', change: '72%', icon: Target, color: 'bg-primary/10 text-primary' },
                        { label: 'Learning Hours', value: '42h', change: '+8h this week', icon: BookOpen, color: 'bg-emerald/10 text-emerald' },
                        { label: 'Applications', value: '12', change: '3 interviews', icon: Send, color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600' },
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card p-5 bg-card border-primary/5 hover:shadow-glow-sm transition-all cursor-pointer group"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm`}>
                                    <stat.icon className="w-5 h-5" />
                                </div>
                                <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-[10px] uppercase font-bold tracking-wider">
                                    {stat.change}
                                </Badge>
                            </div>
                            <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
                            <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Actionable Nudges */}
            {visibleWidgets.nudges && (
                <div className="grid md:grid-cols-2 gap-4">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-card p-4 bg-primary/5 border-primary/10 flex items-center gap-4 group cursor-pointer hover:bg-primary/10 transition-colors shadow-sm"
                    >
                        <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-glow-sm group-hover:scale-110 transition-transform">
                            <Zap className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-primary uppercase tracking-wider">Daily Nudge</p>
                            <p className="font-bold text-sm text-foreground">Update your React skills to unlock 5 new job matches.</p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="glass-card p-4 bg-primary/10 border-primary/10 flex items-center gap-4 group cursor-pointer hover:bg-primary/20 transition-colors shadow-sm"
                    >
                        <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-glow-sm group-hover:scale-110 transition-transform">
                            <Target className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Next Step</p>
                            <p className="font-bold text-sm text-foreground">Complete the 'Advanced State' module in Learning Path.</p>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Main Grid */}
            <div className="grid lg:grid-cols-3 gap-6 pb-8">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                    {visibleWidgets.recommendations && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="glass-card p-6"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-display text-xl font-bold text-foreground">Top Recommendations</h2>
                                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 text-xs font-bold">
                                    View all <ChevronRight className="w-4 h-4 ml-1" />
                                </Button>
                            </div>

                            <div className="space-y-4">
                                {recommendedJobs.map((job, i) => (
                                    <div
                                        key={job.title}
                                        className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl bg-muted/40 hover:bg-primary/5 transition-all cursor-pointer border border-transparent hover:border-primary/10 group shadow-sm"
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white font-extrabold text-lg shrink-0 shadow-sm">
                                            {job.company.charAt(0)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-bold truncate text-base text-foreground">{job.title}</h3>
                                                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[10px] font-bold">
                                                    {job.match}% MATCH
                                                </Badge>
                                            </div>
                                            <p className="text-sm text-muted-foreground">{job.company} • {job.location} • <span className="font-bold text-primary">{job.salary}</span></p>
                                            <div className="flex gap-2 mt-2">
                                                {job.skills.slice(0, 3).map(skill => (
                                                    <Badge key={skill} variant="outline" className="text-[10px] py-0 px-2 h-5">
                                                        {skill}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                        <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-indigo transition-colors mt-auto sm:mt-0" />
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {visibleWidgets.salary && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="glass-card p-6"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="font-display text-xl font-bold">Salary Progression</h2>
                                <div className="flex gap-2">
                                    <Badge variant="secondary" className="bg-emerald/10 text-emerald border-emerald/20">
                                        +12% YoY
                                    </Badge>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-7 text-[10px] gap-1"
                                        onClick={() => setShowELI5(!showELI5)}
                                    >
                                        <Brain className="w-3 h-3 text-indigo" />
                                        {showELI5 ? 'Show Data' : 'Explain Like I\'m 5'}
                                    </Button>
                                </div>
                            </div>

                            <AnimatePresence mode="wait">
                                {showELI5 ? (
                                    <motion.div
                                        key="eli5"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="h-48 flex items-center justify-center text-center p-6 bg-indigo/5 dark:bg-indigo/10 rounded-2xl border border-indigo/10"
                                    >
                                        <div className="space-y-4">
                                            <p className="text-sm font-medium leading-relaxed italic text-indigo-dark">
                                                "This chart shows how much money people in your job are making. It's going up because more companies need these skills! If you keep learning, your line will go up even faster."
                                            </p>
                                            <div className="flex justify-center gap-4 text-[10px] font-bold uppercase text-indigo/60">
                                                <span>📈 Trending Up</span>
                                                <span>💰 High Demand</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="data"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="h-48"
                                    >
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={salaryData}>
                                                <defs>
                                                    <linearGradient id="colorSalary" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                                                        <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <XAxis dataKey="month" hide />
                                                <YAxis hide />
                                                <Tooltip
                                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                                                    formatter={(val) => [`₹ ${val.toLocaleString()}`, 'Avg Salary']}
                                                />
                                                <Area
                                                    type="monotone"
                                                    dataKey="value"
                                                    stroke="#16A34A"
                                                    strokeWidth={3}
                                                    fill="url(#colorSalary)"
                                                />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    )}
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    {visibleWidgets.streak && <DailyStreakWidget />}

                    {visibleWidgets.mentor && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                            className="glass-card p-6 bg-primary/10 border-primary/10 shadow-sm"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center shadow-sm">
                                    <MessageCircle className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-base text-foreground">Career Mentor AI</h3>
                                    <p className="text-xs text-muted-foreground">Quick question?</p>
                                </div>
                            </div>
                            <div className="bg-card/50 p-3 rounded-2xl mb-4 border border-primary/10 shadow-sm backdrop-blur-sm">
                                <p className="text-xs italic leading-relaxed text-muted-foreground">
                                    "Based on your latest skills, I noticed you're ready for Full Stack roles. Want me to build a learning path?"
                                </p>
                            </div>
                            <Button size="sm" className="w-full bg-emerald-600 text-white hover:bg-emerald-700 font-bold shadow-sm">Chat Now</Button>
                        </motion.div>
                    )}

                    {visibleWidgets.badges && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                            className="glass-card p-6"
                        >
                            <h3 className="font-bold text-base mb-4 flex items-center gap-2">
                                <Award className="w-4 h-4 text-indigo" />
                                Latest Badge
                            </h3>
                            <div className="flex flex-col items-center text-center p-4">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-200 to-amber-500 flex items-center justify-center shadow-lg mb-4 ring-4 ring-white">
                                    <Target className="w-10 h-10 text-white" />
                                </div>
                                <h4 className="font-bold text-sm">React Specialist</h4>
                                <p className="text-[10px] text-muted-foreground mt-1 px-4">Earned for completing the advanced React assessment.</p>
                                <div className="mt-4 flex gap-2">
                                    <Button variant="outline" size="sm" className="text-[10px] h-7 px-2">Share</Button>
                                    <Button variant="secondary" size="sm" className="text-[10px] h-7 px-2 text-indigo font-bold">Details</Button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
