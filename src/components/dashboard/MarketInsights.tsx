import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
    Globe,
    Zap,
    Users,
    BarChart as BarChartIcon,
    Search,
    PieChart as PieChartIcon,
    Loader2
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getMarketAnalysis } from '@/lib/aiService';

const trendData = [
    { month: 'Jan', ai: 4000, cloud: 2400, devops: 2400 },
    { month: 'Mar', ai: 5000, cloud: 3000, devops: 2800 },
    { month: 'May', ai: 7000, cloud: 3500, devops: 3200 },
    { month: 'Jul', ai: 8500, cloud: 4500, devops: 4000 },
    { month: 'Sep', ai: 11000, cloud: 5500, devops: 4800 },
    { month: 'Nov', ai: 14000, cloud: 7000, devops: 6000 },
];

const industryData = [
    { name: 'FinTech', value: 85, color: '#6366f1' },
    { name: 'HealthTech', value: 72, color: '#06b6d4' },
    { name: 'E-commerce', value: 68, color: '#f59e0b' },
    { name: 'EdTech', value: 62, color: '#10b981' },
    { name: 'Cybersecurity', value: 58, color: '#8b5cf6' },
];

export default function MarketInsights() {
    const [showELI5, setShowELI5] = useState(false);
    const [aiInsight, setAiInsight] = useState<string>('Loading latest market insights...');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchInsight = async () => {
            setIsLoading(true);
            try {
                const response = await getMarketAnalysis('India');
                if (response.message) {
                    setAiInsight(response.message);
                } else if (response.error) {
                    setAiInsight('Market Analysis offline. Please check your API keys.');
                }
            } catch (err) {
                setAiInsight('Consulting market data experts...');
            } finally {
                setIsLoading(false);
            }
        };
        fetchInsight();
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="font-display text-2xl lg:text-3xl font-bold mb-2">Market Insights AI</h1>
                    <p className="text-muted-foreground">Real-time analysis of global and Indian job market trends.</p>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20">
                    <Globe className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-medium text-amber-500">Live Global Feed</span>
                </div>
            </div>

            {/* Hero Stats */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Demand Index', value: 'High', change: '+12%', icon: TrendingUp, color: 'text-emerald', bg: 'bg-emerald/10' },
                    { label: 'New Job Openings', value: '14,230', change: '+5.4%', icon: Users, color: 'text-indigo', bg: 'bg-indigo/10' },
                    { label: 'Avg Shift Time', value: '3.2 Mos', change: '-10%', icon: Zap, color: 'text-cyan', bg: 'bg-cyan/10' },
                    { label: 'Market Sentiment', value: 'Bullish', change: '85%', icon: BarChartIcon, color: 'text-purple', bg: 'bg-purple/10' },
                ].map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-5"
                    >
                        <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
                            <stat.icon className="w-5 h-5" />
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                        <div className="flex items-end justify-between">
                            <h3 className="text-2xl font-bold">{stat.value}</h3>
                            <span className={`text-xs font-bold flex items-center ${stat.change.startsWith('+') ? 'text-emerald' : 'text-destructive'}`}>
                                {stat.change}
                                {stat.change.startsWith('+') ? <ArrowUpRight className="w-3 h-3 ml-0.5" /> : <ArrowDownRight className="w-3 h-3 ml-0.5" />}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Main Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:col-span-2 glass-card p-6"
                >
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-xl font-bold">Skill Demand Trends (2025)</h2>
                            <p className="text-sm text-muted-foreground">Comparative growth of top tech sectors.</p>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 text-[10px] gap-2 border-indigo/20 text-indigo hover:bg-indigo/5"
                                onClick={() => setShowELI5(!showELI5)}
                            >
                                <Zap className="w-3.5 h-3.5" />
                                {showELI5 ? 'Show Detailed Data' : 'Explain Like I\'m 5'}
                            </Button>
                            <Button size="sm" variant="ghost" className="text-xs">World</Button>
                            <Button size="sm" variant="secondary" className="text-xs">India</Button>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {showELI5 ? (
                            <motion.div
                                key="eli5"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className="h-[350px] flex items-center justify-center bg-indigo/5 rounded-3xl p-8 text-center"
                            >
                                <div className="max-w-lg space-y-6">
                                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-glow-sm">
                                        <TrendingUp className="w-8 h-8 text-indigo" />
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-xl font-bold text-indigo-dark">What's happening in the market?</h3>
                                        <p className="text-sm text-indigo-900/70 leading-relaxed italic">
                                            "The tech world is growing super fast! Think of it like a race where **AI (Artificial Intelligence)** is the fastest runner. If you learn how to use AI and building things online (**Cloud**), you'll be one of the most wanted players in the game!"
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="p-3 bg-white/50 rounded-xl border border-indigo/10">
                                            <p className="text-[10px] font-bold text-indigo uppercase">Hot Tip</p>
                                            <p className="text-xs font-bold text-indigo-900">Learn React</p>
                                        </div>
                                        <div className="p-3 bg-white/50 rounded-xl border border-indigo/10">
                                            <p className="text-[10px] font-bold text-indigo uppercase">Growth</p>
                                            <p className="text-xs font-bold text-indigo-900">+45% Yearly</p>
                                        </div>
                                        <div className="p-3 bg-white/50 rounded-xl border border-indigo/10">
                                            <p className="text-[10px] font-bold text-indigo uppercase">Ease</p>
                                            <p className="text-xs font-bold text-indigo-900">High Entry</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="data"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="h-[350px] w-full"
                            >
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart
                                        data={trendData}
                                        margin={{ top: 10, right: 30, left: 10, bottom: 0 }}
                                    >
                                        <defs>
                                            <linearGradient id="colorAi" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F010" />
                                        <XAxis
                                            dataKey="month"
                                            axisLine={false}
                                            tickLine={false}
                                            padding={{ left: 20, right: 20 }}
                                            tick={{ fill: '#94a3b8', fontSize: 12 }}
                                        />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            width={60}
                                            tick={{ fill: '#94a3b8', fontSize: 12 }}
                                            tickFormatter={(val) => `${val / 1000}k`}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                                border: '1px solid #e2e8f0',
                                                borderRadius: '12px',
                                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                            }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="ai"
                                            name="AI & ML"
                                            stroke="#6366f1"
                                            strokeWidth={3}
                                            fillOpacity={1}
                                            fill="url(#colorAi)"
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="cloud"
                                            name="Cloud Computing"
                                            stroke="#06b6d4"
                                            strokeWidth={2}
                                            fill="transparent"
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="devops"
                                            name="DevOps"
                                            stroke="#8b5cf6"
                                            strokeWidth={2}
                                            fill="transparent"
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Industry Breakdown */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card p-6"
                >
                    <h2 className="text-xl font-bold mb-6">Hot Industries 🔥</h2>
                    <div className="space-y-6">
                        {industryData.map((item, i) => (
                            <div key={item.name} className="space-y-2">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="font-semibold">{item.name}</span>
                                    <span className="text-muted-foreground font-medium">{item.value}% Demand</span>
                                </div>
                                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${item.value}%` }}
                                        transition={{ duration: 1, delay: i * 0.1 }}
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: item.color }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 p-4 rounded-2xl bg-indigo/5 border border-indigo/10 space-y-4">
                        <h4 className="font-bold flex items-center gap-2">
                            <Search className="w-4 h-4 text-indigo" />
                            AI Insight
                        </h4>
                        <div className="min-h-[60px] flex items-center">
                            {isLoading ? (
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                    Analyzing market trends...
                                </div>
                            ) : (
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                    {aiInsight}
                                </p>
                            )}
                        </div>
                        <Button variant="outline" size="sm" className="w-full text-xs">Analyze hiring companies</Button>
                    </div>
                </motion.div>
            </div>

            {/* Trending Topics Tags */}
            <div className="glass-card p-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <PieChartIcon className="w-5 h-5 text-indigo" />
                    Market Buzzwords
                </h3>
                <div className="flex flex-wrap gap-2">
                    {['Generative AI', 'Rust', 'Edge Computing', 'Green Tech', 'SaaS 2.0', 'Metaverse', 'Zero Trust', 'Micro-frontends', 'Serverless', 'Web3'].map(tag => (
                        <Badge
                            key={tag}
                            variant="secondary"
                            className="px-4 py-2 rounded-full cursor-pointer hover:bg-indigo hover:text-white transition-all text-sm"
                        >
                            #{tag}
                        </Badge>
                    ))}
                </div>
            </div>
        </div>
    );
}
