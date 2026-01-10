import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Briefcase, MapPin, ChevronDown, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from '@/lib/utils';

export default function UnifiedSearch() {
    const [experience, setExperience] = useState('1 Year');
    const [isExpOpen, setIsExpOpen] = useState(false);

    const experienceLevels = [
        'Fresher',
        '1 Year',
        '2 Years',
        '3 Years',
        '4 Years',
        '5+ Years',
        '10+ Years'
    ];

    return (
        <section id="jobs" className="py-12 bg-background relative z-10">
            <div className="container mx-auto px-4 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-[2rem] p-6 md:p-10 bg-primary shadow-glow-lg border-none overflow-hidden group relative"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl transition-transform group-hover:scale-110 duration-700" />

                    <div className="relative z-10 text-center mb-10">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-3 font-['Outfit']">
                            Find your dream job now
                        </h2>
                        <p className="text-white/90 text-sm md:text-lg font-medium">
                            5 lakh+ jobs for you to explore with CareerPilot AI
                        </p>
                    </div>

                    <div className="relative max-w-5xl mx-auto">
                        <div className="flex flex-col md:flex-row items-stretch bg-card dark:bg-card rounded-3xl md:rounded-full p-2 gap-2 shadow-2xl border border-white/20">
                            <div className="flex-1 flex items-center px-6 gap-3 border-b md:border-b-0 md:border-r border-border min-h-[60px]">
                                <Search className="w-5 h-5 text-primary shrink-0" />
                                <input
                                    type="text"
                                    placeholder="Software Developer, Skills, Roles..."
                                    className="bg-transparent border-none focus:ring-0 outline-none w-full text-sm font-semibold placeholder:text-muted-foreground"
                                />
                            </div>

                            <div className="flex-[0.7] relative">
                                <Popover open={isExpOpen} onOpenChange={setIsExpOpen}>
                                    <PopoverTrigger asChild>
                                        <div className="flex items-center px-6 gap-3 border-b md:border-b-0 md:border-r border-border min-h-[60px] cursor-pointer group/item hover:bg-secondary/20 transition-colors h-full">
                                            <Briefcase className="w-5 h-5 text-primary shrink-0" />
                                            <div className="flex items-center justify-between w-full">
                                                <span className="text-sm font-semibold text-muted-foreground italic truncate">
                                                    Experience ({experience})
                                                </span>
                                                <ChevronDown className={cn(
                                                    "w-4 h-4 text-muted-foreground transition-transform duration-200",
                                                    isExpOpen && "rotate-180"
                                                )} />
                                            </div>
                                        </div>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-[200px] p-2 rounded-2xl shadow-xl border-border bg-card" align="start">
                                        <div className="space-y-1">
                                            {experienceLevels.map((level) => (
                                                <button
                                                    key={level}
                                                    onClick={() => {
                                                        setExperience(level);
                                                        setIsExpOpen(false);
                                                    }}
                                                    className={cn(
                                                        "w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-xl transition-all",
                                                        experience === level
                                                            ? "bg-primary text-white"
                                                            : "text-foreground hover:bg-secondary"
                                                    )}
                                                >
                                                    {level}
                                                    {experience === level && <Check className="w-4 h-4" />}
                                                </button>
                                            ))}
                                        </div>
                                    </PopoverContent>
                                </Popover>
                            </div>

                            <div className="flex-1 flex items-center px-6 gap-3 min-h-[60px]">
                                <MapPin className="w-5 h-5 text-primary shrink-0" />
                                <input
                                    type="text"
                                    placeholder="Mumbai, Bengaluru, Remote..."
                                    className="bg-transparent border-none focus:ring-0 outline-none w-full text-sm font-semibold placeholder:text-muted-foreground"
                                />
                            </div>

                            <Button className="bg-[#111827] dark:bg-primary dark:text-[#111827] hover:bg-black dark:hover:bg-primary/90 text-white rounded-full px-12 h-14 font-extrabold shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]">
                                Search
                            </Button>
                        </div>
                    </div>

                    {/* Top Companies Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="mt-12 md:mt-16"
                    >
                        <div className="flex items-center justify-center gap-4 mb-8">
                            <div className="h-[1px] w-12 bg-white/20" />
                            <h3 className="text-white/80 text-sm font-bold uppercase tracking-[0.2em]">Top Companies Hiring in India</h3>
                            <div className="h-[1px] w-12 bg-white/20" />
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {[
                                { name: 'TCS', color: 'from-blue-500 to-indigo-600' },
                                { name: 'Infosys', color: 'from-sky-400 to-blue-500' },
                                { name: 'Wipro', color: 'from-indigo-400 to-purple-500' },
                                { name: 'Reliance', color: 'from-red-500 to-red-700' },
                                { name: 'Zoho', color: 'from-amber-400 to-orange-500' },
                                { name: 'Flipkart', color: 'from-blue-600 to-yellow-500' },
                                { name: 'HDFC Bank', color: 'from-blue-800 to-red-600' },
                                { name: 'Swiggy', color: 'from-orange-500 to-orange-600' },
                                { name: 'Zomato', color: 'from-rose-500 to-red-600' },
                                { name: 'Paytm', color: 'from-sky-500 to-blue-600' },
                                { name: 'Ola', color: 'from-lime-400 to-green-500' },
                                { name: 'HCL Tech', color: 'from-blue-500 to-sky-400' }
                            ].map((company) => (
                                <motion.div
                                    key={company.name}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                    className="bg-white/10 backdrop-blur-sm border border-white/10 p-4 rounded-2xl flex flex-col items-center justify-center gap-3 group cursor-pointer hover:bg-white/20 transition-all shadow-lg"
                                >
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${company.color} flex items-center justify-center text-white font-black text-xs shadow-glow-sm`}>
                                        {company.name.slice(0, 2).toUpperCase()}
                                    </div>
                                    <span className="text-white font-bold text-[10px] md:text-xs text-center">{company.name}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
