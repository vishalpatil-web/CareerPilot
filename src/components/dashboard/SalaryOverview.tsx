import { motion } from 'framer-motion';
import {
    DollarSign,
    MapPin,
    Briefcase,
    BarChart2,
    TrendingUp,
    Info,
    Building,
    GraduationCap
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const citySalaryData = [
    { city: 'Bengaluru', avg: 12.5, top: 28.0 },
    { city: 'Hyderabad', avg: 10.8, top: 24.5 },
    { city: 'Pune', avg: 9.2, top: 22.0 },
    { city: 'NCR', avg: 11.2, top: 26.0 },
    { city: 'Mumbai', avg: 10.5, top: 30.0 },
    { city: 'Chennai', avg: 8.8, top: 18.0 },
];

export default function SalaryOverview() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="font-display text-2xl lg:text-3xl font-bold mb-2">Salary Insights (₹ LPA)</h1>
                    <p className="text-muted-foreground">Detailed compensation data across Indian tech hubs.</p>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo/10 border border-indigo/20">
                    <DollarSign className="w-4 h-4 text-indigo" />
                    <span className="text-sm font-medium text-indigo">Real-time ₹ INR Data</span>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Main Stats Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:col-span-1 glass-card p-6 flex flex-col justify-between"
                >
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-xl bg-indigo/10 flex items-center justify-center">
                                <Building className="w-6 h-6 text-indigo" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Current Role</h3>
                                <p className="text-sm text-muted-foreground">Software Engineer</p>
                            </div>
                        </div>

                        <div className="space-y-6 mb-8">
                            <div>
                                <p className="text-sm text-muted-foreground mb-1">Entry Level Average</p>
                                <h2 className="text-3xl font-bold text-foreground">₹ 6.5 - 9.0 <span className="text-lg font-medium opacity-60">LPA</span></h2>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground mb-1">Mid Level Average</p>
                                <h2 className="text-3xl font-bold text-indigo">₹ 14.0 - 22.0 <span className="text-lg font-medium opacity-60">LPA</span></h2>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground mb-1">Senior Level Average</p>
                                <h2 className="text-3xl font-bold text-foreground">₹ 35.0+ <span className="text-lg font-medium opacity-60">LPA</span></h2>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-secondary/50 border border-border space-y-3">
                        <div className="flex items-center gap-2 text-xs font-bold text-indigo">
                            <TrendingUp className="w-4 h-4" />
                            GROWTH TREND
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            Salaries for this role have increased by <span className="font-bold text-emerald">15%</span> in the last 12 months due to high demand for cloud expertise.
                        </p>
                    </div>
                </motion.div>

                {/* City Chart Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="lg:col-span-2 glass-card p-6"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-bold">City-wise Compensation (₹ LPA)</h2>
                        <div className="flex gap-2">
                            <Badge variant="outline" className="text-[10px]">TIER 1 CITIES</Badge>
                        </div>
                    </div>

                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={citySalaryData}
                                layout="vertical"
                                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                            >
                                <XAxis type="number" hide />
                                <YAxis
                                    dataKey="city"
                                    type="category"
                                    axisLine={false}
                                    tickLine={false}
                                    width={100}
                                    tick={{ fill: 'hsl(var(--foreground))', fontSize: 13, fontWeight: 500 }}
                                />
                                <Tooltip
                                    cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                                    contentStyle={{
                                        borderRadius: '12px',
                                        border: 'none',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                        backgroundColor: 'hsl(var(--background))',
                                        color: 'hsl(var(--foreground))'
                                    }}
                                    formatter={(val) => [`₹ ${val} LPA`, 'Average']}
                                />
                                <Bar dataKey="avg" radius={[0, 8, 8, 0]} barSize={24} animationDuration={1500}>
                                    {citySalaryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index === 0 ? '#6366f1' : '#cbd5e1'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-6 flex items-center justify-around p-4 rounded-xl border border-dashed border-border bg-white/30">
                        <div className="text-center">
                            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mb-1">Max Salary</p>
                            <p className="font-bold">₹ 55 LPA</p>
                        </div>
                        <div className="w-[1px] h-8 bg-border" />
                        <div className="text-center">
                            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mb-1">Avg Benefits</p>
                            <p className="font-bold">₹ 2.4 LPA</p>
                        </div>
                        <div className="w-[1px] h-8 bg-border" />
                        <div className="text-center">
                            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mb-1">Retention Bonus</p>
                            <p className="font-bold">₹ 1 - 5L</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Comparison & Details */}
            <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-6"
                >
                    <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-indigo" />
                        Metro vs Non-Metro
                    </h3>
                    <div className="space-y-4">
                        {[
                            { hub: 'Bengaluru (Tier 1)', multiplier: 1.0, base: '₹ 12L' },
                            { hub: 'Hyderabad (Tier 1)', multiplier: 0.85, base: '₹ 10L' },
                            { hub: 'Ahmedabad (Tier 2)', multiplier: 0.65, base: '₹ 7.5L' },
                            { hub: 'Remote (Global)', multiplier: 1.4, base: '₹ 18L' },
                        ].map((hub, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/30 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center border border-border">
                                        <span className="text-xs font-bold text-indigo">{i + 1}</span>
                                    </div>
                                    <span className="text-sm font-medium">{hub.hub}</span>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold">{hub.base}</p>
                                    <p className="text-[10px] text-muted-foreground">x{hub.multiplier} parity</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card p-6 border-indigo/10 bg-indigo/[0.02]"
                >
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-indigo" />
                        Education Impact
                    </h3>
                    <div className="space-y-6 pt-4">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-xl bg-white border border-border text-xs font-bold text-indigo">IIT/NIT</div>
                            <div className="flex-1">
                                <p className="text-sm font-bold">+40% Base Salary</p>
                                <p className="text-xs text-muted-foreground">Tier-1 engineering graduates command the highest entry-level packages in India.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-xl bg-white border border-border text-xs font-bold text-purple">MASTERS</div>
                            <div className="flex-1">
                                <p className="text-sm font-bold">+20% Mid-Career</p>
                                <p className="text-xs text-muted-foreground">An MS or M.Tech generally leads to faster promotions to Lead/Architect roles.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-xl bg-white border border-border text-xs font-bold text-emerald">SKILL-UP</div>
                            <div className="flex-1">
                                <p className="text-sm font-bold">+15% Annual</p>
                                <p className="text-xs text-muted-foreground">Specialized certifications can lead to significant out-of-turn retention bonuses.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
