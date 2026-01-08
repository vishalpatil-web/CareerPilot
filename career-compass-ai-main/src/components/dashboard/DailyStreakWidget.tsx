import { motion } from 'framer-motion';
import { Flame, Trophy } from 'lucide-react';
import { useGamification } from '@/context/GamificationContext';
import { Progress } from '@/components/ui/progress';

export default function DailyStreakWidget() {
    const { streak, xp, level, nextLevelXP } = useGamification();
    const progress = (xp % 1000) / 1000 * 100;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-4 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/20 border-orange-200/50 dark:border-orange-500/20 shadow-sm relative overflow-hidden group"
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-400/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />

            <div className="flex items-center justify-between mb-3 relative z-10">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/50 text-orange-600 dark:text-orange-400 flex items-center justify-center shadow-inner">
                        <Flame className="w-5 h-5 fill-current" />
                    </div>
                    <span className="font-bold text-sm text-foreground">Daily Streak</span>
                </div>
                <div className="flex flex-col items-end">
                    <span className="font-display text-2xl font-black text-orange-500">{streak}</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Days</span>
                </div>
            </div>

            <div className="space-y-2 relative z-10">
                <div className="flex justify-between text-xs font-medium">
                    <span className="text-muted-foreground">Level {level}</span>
                    <span className="text-primary font-bold">{Math.floor(nextLevelXP - xp)} XP to go</span>
                </div>
                <Progress value={progress} className="h-2 bg-orange-100 dark:bg-orange-900/30" />
                <div className="flex items-center gap-1.5 mt-2">
                    <Trophy className="w-3 h-3 text-yellow-500" />
                    <span className="text-[10px] text-muted-foreground">Top 5% of learners this week</span>
                </div>
            </div>
        </motion.div>
    );
}
