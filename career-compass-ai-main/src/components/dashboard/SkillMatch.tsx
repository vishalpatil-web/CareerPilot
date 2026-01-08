import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, Zap, ChevronRight, Search, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

export default function SkillMatch() {
    const [skills, setSkills] = useState(['React', 'TypeScript', 'Tailwind CSS', 'Next.js']);
    const [newSkill, setNewSkill] = useState('');

    const addSkill = () => {
        if (newSkill && !skills.includes(newSkill)) {
            setSkills([...skills, newSkill]);
            setNewSkill('');
        }
    };

    const removeSkill = (skill: string) => {
        setSkills(skills.filter(s => s !== skill));
    };

    const matches = [
        { title: 'Frontend Engineer', match: 94, missing: ['GraphQL', 'Testing Library'] },
        { title: 'Full Stack Developer', match: 82, missing: ['Node.js', 'PostgreSQL'] },
        { title: 'UI Developer', match: 78, missing: ['Figma', 'Storybook'] },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="font-display text-2xl lg:text-3xl font-bold mb-2">Skill-Match Engine</h1>
                    <p className="text-muted-foreground">Analyze your profile and find the best career fits.</p>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo/10 border border-indigo/20">
                    <Brain className="w-4 h-4 text-indigo" />
                    <span className="text-sm font-medium text-indigo">Active AI Agent</span>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column - Inputs */}
                <div className="lg:col-span-1 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-6"
                    >
                        <h2 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
                            <Zap className="w-5 h-5 text-indigo" />
                            Your Skills
                        </h2>

                        <div className="flex gap-2 mb-4">
                            <div className="relative flex-1">
                                <input
                                    type="text"
                                    value={newSkill}
                                    onChange={(e) => setNewSkill(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                                    placeholder="Add a skill..."
                                    className="w-full h-10 pl-4 pr-10 rounded-xl bg-secondary border-none focus:ring-2 focus:ring-indigo/50 outline-none text-sm"
                                />
                                <button
                                    onClick={addSkill}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-indigo"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {skills.map(skill => (
                                <Badge
                                    key={skill}
                                    variant="secondary"
                                    className="pl-3 pr-2 py-1.5 rounded-lg flex items-center gap-2 group"
                                >
                                    {skill}
                                    <button onClick={() => removeSkill(skill)} className="hover:text-destructive">
                                        <X className="w-3 h-3" />
                                    </button>
                                </Badge>
                            ))}
                        </div>

                        <Button className="w-full mt-6 bg-indigo hover:bg-indigo-dark text-white rounded-xl">
                            Sync LinkedIn Profile
                        </Button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass-card p-6"
                    >
                        <h2 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
                            <Target className="w-5 h-5 text-cyan" />
                            Career Goals
                        </h2>
                        <div className="space-y-3">
                            <label className="text-sm font-medium text-muted-foreground">Target Role</label>
                            <select className="w-full h-10 px-4 rounded-xl bg-secondary border-none outline-none text-sm cursor-pointer">
                                <option>Software Engineer</option>
                                <option>Product Manager</option>
                                <option>Data Scientist</option>
                                <option>UI/UX Designer</option>
                            </select>
                        </div>
                        <div className="mt-4 space-y-3">
                            <label className="text-sm font-medium text-muted-foreground">Experience Level</label>
                            <div className="grid grid-cols-3 gap-2">
                                {['Entry', 'Mid', 'Senior'].map(lvl => (
                                    <button key={lvl} className={`py-2 text-xs rounded-lg transition-all ${lvl === 'Entry' ? 'bg-indigo text-white' : 'bg-secondary text-muted-foreground hover:bg-secondary/80'}`}>
                                        {lvl}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Right Column - Results */}
                <div className="lg:col-span-2 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-card p-6"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-display text-xl font-bold text-foreground">Top Job Matches</h2>
                            <Badge variant="outline" className="bg-indigo/10 text-indigo border-indigo/20">
                                AI Powered
                            </Badge>
                        </div>

                        <div className="space-y-4">
                            {matches.map((job, i) => (
                                <div
                                    key={job.title}
                                    className="p-5 rounded-2xl bg-secondary/30 border border-transparent hover:border-indigo/20 transition-all hover:bg-secondary/50 group"
                                >
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo to-cyan flex items-center justify-center text-white font-bold text-xl">
                                                {job.title[0]}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg mb-1">{job.title}</h3>
                                                <div className="flex flex-wrap gap-2">
                                                    <span className="text-xs text-muted-foreground">Missing skills:</span>
                                                    {job.missing.map(s => (
                                                        <Badge key={s} variant="outline" className="text-[10px] text-destructive border-destructive/20 bg-destructive/5">
                                                            {s}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="flex items-center gap-2 mb-2 justify-end">
                                                <span className="text-sm font-medium text-muted-foreground">Match Score</span>
                                                <span className="text-xl font-bold text-indigo">{job.match}%</span>
                                            </div>
                                            <Progress value={job.match} className="w-32 h-2 ml-auto" />
                                        </div>
                                    </div>
                                    <div className="mt-4 flex justify-end gap-3">
                                        <Button variant="ghost" size="sm" className="text-indigo">Details</Button>
                                        <Button size="sm" className="bg-indigo text-white rounded-lg">Apply Now</Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-card p-6 bg-gradient-to-r from-emerald/5 to-cyan/5 border-emerald/10"
                    >
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-emerald/20 flex items-center justify-center shrink-0">
                                <Zap className="w-6 h-6 text-emerald" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1 text-emerald-dark">AI Optimization Tip</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    Adding <span className="text-foreground font-semibold">"GraphQL"</span> to your skill set would increase your match score for Frontend Engineer roles by <span className="text-emerald font-bold">+12%</span>.
                                </p>
                                <Button variant="link" className="p-0 h-auto text-emerald mt-2 font-semibold">
                                    View recommended course <ChevronRight className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
