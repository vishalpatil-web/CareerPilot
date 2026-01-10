import { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import {
    Plus,
    MoreHorizontal,
    Calendar,
    Link as LinkIcon,
    Building2,
    CheckCircle2,
    Clock,
    AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Job {
    id: string;
    title: string;
    company: string;
    status: 'applied' | 'interview' | 'offer' | 'rejected';
    date: string;
    priority: 'low' | 'medium' | 'high';
}

export default function JobTracker() {
    const [jobs, setJobs] = useState<Job[]>([
        { id: '1', title: 'Frontend Developer', company: 'Google', status: 'interview', date: '2024-03-24', priority: 'high' },
        { id: '2', title: 'Product UI Designer', company: 'Microsoft', status: 'applied', date: '2024-03-22', priority: 'medium' },
        { id: '3', title: 'React Engineer', company: 'Meta', status: 'offer', date: '2024-03-20', priority: 'high' },
        { id: '4', title: 'Junior Dev', company: 'Amazon', status: 'applied', date: '2024-03-15', priority: 'low' },
    ]);

    const [isAddingMode, setIsAddingMode] = useState(false);
    const [newJob, setNewJob] = useState({ title: '', company: '', status: 'applied' as const, priority: 'medium' as const });

    const handleAddJob = () => {
        if (!newJob.title || !newJob.company) return;
        const job: Job = {
            id: Date.now().toString(),
            title: newJob.title,
            company: newJob.company,
            status: newJob.status,
            priority: newJob.priority,
            date: new Date().toISOString().split('T')[0]
        };
        setJobs([job, ...jobs]);
        setNewJob({ title: '', company: '', status: 'applied', priority: 'medium' });
        setIsAddingMode(false);
    };

    const columns = [
        { id: 'applied', label: 'Applied', icon: Clock, color: 'text-amber-500' },
        { id: 'interview', label: 'Interviewing', icon: Calendar, color: 'text-indigo-400 dark:text-indigo-300' },
        { id: 'offer', label: 'Offers', icon: CheckCircle2, color: 'text-emerald-500' },
        { id: 'rejected', label: 'Closed', icon: AlertCircle, color: 'text-muted-foreground' },
    ];

    return (
        <div className="space-y-6 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="font-display text-2xl lg:text-3xl font-bold mb-2">Job Application Tracker</h1>
                    <p className="text-muted-foreground">Manage and track your career opportunities in one place.</p>
                </div>
                <Button
                    onClick={() => setIsAddingMode(!isAddingMode)}
                    className="bg-indigo text-white rounded-xl gap-2 h-11 px-6 shadow-glow-sm"
                >
                    <Plus className="w-4 h-4" /> {isAddingMode ? 'Close' : 'Add Application'}
                </Button>
            </div>

            {isAddingMode && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-6 border-indigo/30 bg-indigo/5"
                >
                    <div className="grid md:grid-cols-4 gap-4 items-end">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-muted-foreground">JOB TITLE</label>
                            <input
                                className="w-full bg-background border border-border rounded-xl px-4 h-11 text-sm outline-none focus:border-indigo"
                                placeholder="e.g. Frontend Developer"
                                value={newJob.title}
                                onChange={e => setNewJob({ ...newJob, title: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-muted-foreground">COMPANY</label>
                            <input
                                className="w-full bg-background border border-border rounded-xl px-4 h-11 text-sm outline-none focus:border-indigo"
                                placeholder="e.g. Google"
                                value={newJob.company}
                                onChange={e => setNewJob({ ...newJob, company: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-muted-foreground">STATUS</label>
                            <select
                                className="w-full bg-background border border-border rounded-xl px-4 h-11 text-sm outline-none focus:border-indigo appearance-none"
                                value={newJob.status}
                                onChange={e => setNewJob({ ...newJob, status: e.target.value as any })}
                            >
                                <option value="applied">Applied</option>
                                <option value="interview">Interviewing</option>
                                <option value="offer">Offer</option>
                                <option value="rejected">Rejected</option>
                            </select>
                        </div>
                        <Button
                            onClick={handleAddJob}
                            className="bg-indigo text-white rounded-xl h-11"
                        >
                            Save Job
                        </Button>
                    </div>
                </motion.div>
            )}

            <div className="grid lg:grid-cols-4 gap-6 overflow-x-auto pb-4 min-w-[1000px] lg:min-w-0">
                {columns.map((col) => (
                    <div key={col.id} className="space-y-4 min-w-[250px]">
                        <div className="flex items-center justify-between px-2">
                            <div className="flex items-center gap-2">
                                <col.icon className={`w-4 h-4 ${col.color}`} />
                                <h3 className="font-bold text-sm uppercase tracking-wider">{col.label}</h3>
                                <Badge variant="secondary" className="text-[10px] py-0 h-5">
                                    {jobs.filter(j => j.status === col.id).length}
                                </Badge>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                            </Button>
                        </div>

                        <div className="space-y-3 min-h-[500px] p-2.5 rounded-2xl bg-secondary/10 border border-dashed border-border/50 dark:bg-slate-950/40 dark:border-indigo/10">
                            {jobs.filter(j => j.status === col.id).map((job, i) => (
                                <motion.div
                                    key={job.id}
                                    layoutId={job.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    whileHover={{ y: -4, scale: 1.02 }}
                                    className="glass-card p-4 hover:shadow-glow-md transition-all cursor-grab active:cursor-grabbing border-border dark:border-indigo/30 dark:bg-slate-900/60"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <Badge variant="outline" className={`text-[9px] py-0 h-4 ${job.priority === 'high' ? 'border-coral text-coral bg-coral/5' :
                                            job.priority === 'medium' ? 'border-amber-500 text-amber-500 bg-amber-500/5' :
                                                'border-slate-400 text-slate-500'
                                            }`}>
                                            {job.priority.toUpperCase()}
                                        </Badge>
                                        <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2">
                                            <LinkIcon className="w-3 h-3 text-muted-foreground" />
                                        </Button>
                                    </div>
                                    <h4 className="font-bold text-sm mb-1 leading-tight">{job.title}</h4>
                                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                                        <Building2 className="w-3 h-3" />
                                        {job.company}
                                    </div>
                                    <div className="flex items-center justify-between pt-3 border-t border-border/50 text-[10px] text-muted-foreground">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {new Date(job.date).toLocaleDateString()}
                                        </span>
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="w-5 h-5 rounded-full border border-background bg-secondary" />
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                            <Button variant="ghost" className="w-full text-xs text-muted-foreground hover:text-indigo dashed-border h-10 rounded-xl">
                                + Drop here
                            </Button>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}
