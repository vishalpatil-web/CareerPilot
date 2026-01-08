import { motion } from 'framer-motion';
import { Map, CheckCircle2, Circle, Clock, Award, BookOpen, ExternalLink, Sparkles, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

export default function LearningPath() {
    const roadmap = [
        {
            title: 'Phase 1: Advanced React Patterns',
            status: 'completed',
            topics: ['Compound Components', 'Render Props', 'HOCs', 'Custom Hooks'],
            time: '2 weeks ago',
        },
        {
            title: 'Phase 2: State Management & Performance',
            status: 'current',
            topics: ['Redux Toolkit', 'Zustand', 'React Query', 'Memoization'],
            time: 'In progress',
            progress: 65,
        },
        {
            title: 'Phase 3: Testing & Quality',
            status: 'upcoming',
            topics: ['Jest', 'React Testing Library', 'Cypress', 'CI/CD'],
            time: 'Starts next week',
        },
        {
            title: 'Phase 4: Full Stack Integration',
            status: 'upcoming',
            topics: ['Node.js', 'Express', 'PostgreSQL', 'Prisma'],
            time: '3 weeks from now',
        }
    ];

    const courses = [
        { title: 'Full Stack Development (MERN)', provider: 'Coursera', duration: '12 weeks', level: 'Intermediate', rating: 4.8 },
        { title: 'Advanced Cloud Architecture', provider: 'AWS Training', duration: '8 weeks', level: 'Advanced', rating: 4.9 },
        { title: 'UI/UX Design Masterclass', provider: 'Udemy', duration: '6 weeks', level: 'Beginner', rating: 4.7 },
    ];

    return (
        <div className="space-y-6 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="font-display text-2xl lg:text-3xl font-bold mb-2">AI-Generated Learning Path</h1>
                    <p className="text-muted-foreground">Your personalized roadmap to becoming a Full Stack Developer.</p>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald/10 border border-emerald/20">
                    <Map className="w-4 h-4 text-emerald" />
                    <span className="text-sm font-medium text-emerald">Personalized for You</span>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Roadmap */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="relative pl-8 space-y-12 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
                        {roadmap.map((phase, i) => (
                            <motion.div
                                key={phase.title}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="relative"
                            >
                                {/* Marker */}
                                <div className={`absolute -left-[37px] top-1 w-6 h-6 rounded-full border-2 bg-white flex items-center justify-center z-10 ${phase.status === 'completed' ? 'border-emerald bg-emerald text-white' :
                                    phase.status === 'current' ? 'border-indigo bg-white text-indigo' : 'border-border bg-white text-muted-foreground'
                                    }`}>
                                    {phase.status === 'completed' ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                                </div>

                                <div className={`glass-card p-6 ${phase.status === 'current' ? 'ring-2 ring-indigo shadow-glow-sm' : ''}`}>
                                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-bold text-xl">{phase.title}</h3>
                                                {phase.status === 'current' && <Badge className="bg-indigo text-white text-[10px]">CURRENT</Badge>}
                                            </div>
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {phase.time}</span>
                                                <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {phase.topics.length} topics</span>
                                            </div>
                                        </div>
                                        {phase.status === 'completed' && (
                                            <div className="flex items-center gap-2 text-emerald font-semibold text-sm">
                                                <Award className="w-5 h-5" /> Completed
                                            </div>
                                        )}
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-3 mb-4">
                                        {phase.topics.map(topic => (
                                            <div key={topic} className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <div className={`w-1.5 h-1.5 rounded-full ${phase.status === 'completed' ? 'bg-emerald' : 'bg-border'}`} />
                                                {topic}
                                            </div>
                                        ))}
                                    </div>

                                    {phase.status === 'current' && (
                                        <div className="space-y-3 pt-4 border-t border-border">
                                            <div className="flex justify-between text-sm">
                                                <span className="font-medium text-foreground">Phase Progress</span>
                                                <span className="text-indigo font-bold">{phase.progress}%</span>
                                            </div>
                                            <Progress value={phase.progress} className="h-2 rounded-full" />
                                            <div className="flex justify-between items-center pt-2">
                                                <p className="text-xs text-muted-foreground italic">Keep going! You're almost done with state management.</p>
                                                <Button size="sm" className="bg-indigo text-white px-6">Continue Learning</Button>
                                            </div>
                                        </div>
                                    )}

                                    {phase.status === 'upcoming' && (
                                        <div className="pt-4 border-t border-border">
                                            <Button variant="outline" size="sm" className="w-full sm:w-auto">Pre-order Materials</Button>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card p-6 bg-gradient-to-br from-indigo/5 to-purple/5"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-xl bg-indigo/10 flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-indigo" />
                            </div>
                            <h3 className="font-bold text-lg">Weekly Goals</h3>
                        </div>

                        <div className="space-y-3">
                            {[
                                { task: 'Complete Redux Toolkit module', done: true },
                                { task: 'Build a small project with Zustand', done: false },
                                { task: 'Solve 5 TypeScript problems', done: false },
                                { task: 'Attend community webinar', done: true },
                            ].map((goal, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ x: 5, scale: 1.02 }}
                                    className={`flex items-start gap-4 p-4 rounded-2xl border transition-all ${goal.done
                                            ? 'bg-emerald/5 border-emerald/20 dark:bg-emerald/10 opacity-80'
                                            : 'bg-white/80 border-border dark:bg-slate-950/40 dark:border-indigo/20 shadow-sm'
                                        }`}
                                >
                                    <div className={`mt-0.5 w-6 h-6 rounded-full border flex items-center justify-center transition-all shadow-sm ${goal.done
                                            ? 'bg-emerald border-emerald text-white shadow-emerald/20'
                                            : 'border-muted-foreground/30 text-transparent bg-background'
                                        }`}>
                                        <CheckCircle2 className={`w-4 h-4 ${goal.done ? 'scale-110' : ''}`} />
                                    </div>
                                    <div className="flex-1">
                                        <span className={`text-sm font-semibold leading-tight ${goal.done
                                                ? 'line-through text-muted-foreground/50'
                                                : 'text-foreground/90'
                                            }`}>
                                            {goal.task}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <Button variant="soft" className="w-full mt-6 text-indigo">
                            Adjust My Pace
                        </Button>
                    </motion.div>

                    <div className="glass-card p-6">
                        <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                            <Rocket className="w-5 h-5 text-indigo" />
                            Recommended Courses
                        </h3>
                        <div className="space-y-4">
                            {courses.map((course, i) => (
                                <div key={i} className="group p-4 rounded-xl border border-border hover:border-indigo/30 transition-all cursor-pointer">
                                    <h4 className="font-semibold text-sm mb-1 group-hover:text-indigo transition-colors">{course.title}</h4>
                                    <p className="text-xs text-muted-foreground mb-3">{course.provider} • {course.duration}</p>
                                    <div className="flex items-center justify-between">
                                        <Badge variant="secondary" className="text-[10px]">{course.level}</Badge>
                                        <div className="flex items-center gap-1">
                                            <span className="text-xs font-bold text-amber-500">★</span>
                                            <span className="text-xs font-medium">{course.rating}</span>
                                            <ExternalLink className="w-3 h-3 ml-2 text-muted-foreground group-hover:text-indigo" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Button variant="ghost" className="w-full mt-4 text-xs">Browse all 2,000+ courses</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
