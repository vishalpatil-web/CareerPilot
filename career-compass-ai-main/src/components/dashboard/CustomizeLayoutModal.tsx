import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layout, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useDashboardLayout, WidgetId } from '@/context/DashboardLayoutContext';

interface CustomizeLayoutModalProps {
    open: boolean;
    onClose: () => void;
}

const widgetLabels: Record<WidgetId, string> = {
    stats: 'Key Statistics',
    nudges: 'Daily Nudges',
    recommendations: 'Job Recommendations',
    salary: 'Salary Overview',
    mentor: 'Career Mentor',
    badges: 'Latest Badge',
    streak: 'Daily Streak',
};

export default function CustomizeLayoutModal({ open, onClose }: CustomizeLayoutModalProps) {
    const { visibleWidgets, toggleWidget, resetLayout } = useDashboardLayout();

    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-md bg-card border border-border p-6 rounded-3xl shadow-glow-lg z-50"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                    <Layout className="w-5 h-5" />
                                </div>
                                <div>
                                    <h2 className="font-bold text-lg">Customize Layout</h2>
                                    <p className="text-xs text-muted-foreground">Show or hide dashboard widgets</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
                                <X className="w-5 h-5" />
                            </Button>
                        </div>

                        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                            {(Object.keys(widgetLabels) as WidgetId[]).map((id) => (
                                <div key={id} className="flex items-center justify-between p-3 rounded-2xl bg-secondary/50 border border-transparent hover:border-primary/20 transition-all">
                                    <div className="flex items-center gap-3">
                                        {visibleWidgets[id] ? (
                                            <Eye className="w-4 h-4 text-primary" />
                                        ) : (
                                            <EyeOff className="w-4 h-4 text-muted-foreground" />
                                        )}
                                        <Label htmlFor={id} className="font-medium cursor-pointer">{widgetLabels[id]}</Label>
                                    </div>
                                    <Switch
                                        id={id}
                                        checked={visibleWidgets[id]}
                                        onCheckedChange={() => toggleWidget(id)}
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 pt-4 border-t border-border flex gap-3">
                            <Button variant="outline" className="flex-1" onClick={resetLayout}>
                                <RotateCcw className="w-4 h-4 mr-2" />
                                Reset Default
                            </Button>
                            <Button className="flex-1" onClick={onClose}>
                                Done
                            </Button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
