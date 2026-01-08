import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    User,
    Bell,
    Shield,
    Briefcase,
    Globe,
    Smartphone,
    Mail,
    Lock,
    Eye,
    EyeOff,
    CheckCircle2,
    Palette
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function SettingsDashboard() {
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="space-y-6 pb-12">
            <div>
                <h1 className="font-display text-2xl lg:text-3xl font-bold mb-2">Account Settings</h1>
                <p className="text-muted-foreground">Manage your profile, preferences, and account security.</p>
            </div>

            <Tabs defaultValue="profile" className="w-full">
                <TabsList className="bg-secondary/50 p-1 rounded-2xl mb-8 border border-border/50">
                    <TabsTrigger value="profile" className="rounded-xl px-6 data-[state=active]:bg-indigo data-[state=active]:text-white">
                        <User className="w-4 h-4 mr-2" /> Profile
                    </TabsTrigger>
                    <TabsTrigger value="career" className="rounded-xl px-6 data-[state=active]:bg-indigo data-[state=active]:text-white">
                        <Briefcase className="w-4 h-4 mr-2" /> Career
                    </TabsTrigger>
                    <TabsTrigger value="notifications" className="rounded-xl px-6 data-[state=active]:bg-indigo data-[state=active]:text-white">
                        <Bell className="w-4 h-4 mr-2" /> Notifications
                    </TabsTrigger>
                    <TabsTrigger value="security" className="rounded-xl px-6 data-[state=active]:bg-indigo data-[state=active]:text-white">
                        <Shield className="w-4 h-4 mr-2" /> Security
                    </TabsTrigger>
                    <TabsTrigger value="appearance" className="rounded-xl px-6 data-[state=active]:bg-indigo data-[state=active]:text-white">
                        <Palette className="w-4 h-4 mr-2" /> Appearance
                    </TabsTrigger>
                </TabsList>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <TabsContent value="profile" className="space-y-6 outline-none">
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="md:col-span-1">
                                <h3 className="text-lg font-bold mb-1">Personal Information</h3>
                                <p className="text-sm text-muted-foreground">This info will be used to personalize your AI career advice.</p>
                            </div>
                            <div className="md:col-span-2 glass-card p-6 space-y-4 dark:bg-slate-900/40 border-border dark:border-indigo/10">
                                <div className="flex items-center gap-6 mb-6">
                                    <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo to-purple flex items-center justify-center text-white text-2xl font-bold shadow-glow-sm">
                                        JD
                                    </div>
                                    <div>
                                        <Button variant="outline" size="sm" className="rounded-xl mb-2">Change Avatar</Button>
                                        <p className="text-[10px] text-muted-foreground uppercase font-bold">JPG, PNG or SVG. Max 2MB.</p>
                                    </div>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-muted-foreground">Full Name</label>
                                        <Input defaultValue="John Doe" className="rounded-xl bg-secondary/50 border-none h-11" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-muted-foreground">Email Address</label>
                                        <Input defaultValue="john.doe@example.com" className="rounded-xl bg-secondary/50 border-none h-11" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase text-muted-foreground">Professional Bio</label>
                                    <textarea
                                        className="w-full min-h-[100px] rounded-xl bg-secondary/50 border-none p-3 text-sm focus:ring-2 focus:ring-indigo outline-none transition-all"
                                        placeholder="Tell CareerPilot a little about your journey..."
                                        defaultValue="Passionate Frontend Developer focused on building clean, interactive user experiences with React."
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6 pt-6 border-t border-border">
                            <div className="md:col-span-1">
                                <h3 className="text-lg font-bold mb-1">Location & Language</h3>
                                <p className="text-sm text-muted-foreground">Help AI agents find jobs in your preferred region.</p>
                            </div>
                            <div className="md:col-span-2 glass-card p-6 space-y-4 dark:bg-slate-900/40 border-border dark:border-indigo/10">
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-muted-foreground">Location</label>
                                        <div className="relative">
                                            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input defaultValue="Mumbai, India" className="rounded-xl bg-secondary/50 border-none h-11 pl-10" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-muted-foreground">Preferred Language</label>
                                        <Input defaultValue="English (India)" className="rounded-xl bg-secondary/50 border-none h-11" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="career" className="space-y-6 outline-none">
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="md:col-span-1">
                                <h3 className="text-lg font-bold mb-1">Career Goal</h3>
                                <p className="text-sm text-muted-foreground">Define where you want to be. Our AI works backwards from here.</p>
                            </div>
                            <div className="md:col-span-2 glass-card p-6 space-y-6 dark:bg-slate-900/40 border-border dark:border-indigo/10">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase text-muted-foreground">Target Role</label>
                                    <Input defaultValue="Senior Frontend Engineer" className="rounded-xl bg-secondary/50 border-none h-11" />
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-muted-foreground">Min. Target Salary (Annual)</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-muted-foreground">₹</span>
                                            <Input defaultValue="24,00,000" className="rounded-xl bg-secondary/50 border-none h-11 pl-8" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-muted-foreground">Max. Target Salary (Annual)</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-muted-foreground">₹</span>
                                            <Input defaultValue="35,00,000" className="rounded-xl bg-secondary/50 border-none h-11 pl-8" />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-xs font-bold uppercase text-muted-foreground">Target Industries</label>
                                    <div className="flex flex-wrap gap-2">
                                        {['FinTech', 'AI/ML', 'E-commerce', 'HealthTech'].map(tag => (
                                            <Badge key={tag} className="bg-indigo/10 text-indigo hover:bg-indigo hover:text-white transition-all cursor-pointer py-1.5 px-3 rounded-lg border-indigo/20">
                                                {tag} ×
                                            </Badge>
                                        ))}
                                        <button className="text-xs font-bold text-indigo hover:underline">+ Add Industry</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="notifications" className="space-y-6 outline-none">
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="md:col-span-1">
                                <h3 className="text-lg font-bold mb-1">Communication</h3>
                                <p className="text-sm text-muted-foreground">How and when should CareerPilot reach out to you?</p>
                            </div>
                            <div className="md:col-span-2 glass-card p-6 space-y-6 dark:bg-slate-900/40 border-border dark:border-indigo/10">
                                {[
                                    { title: 'New Job Matches', desc: 'Get notified as soon as a company posts a job matching your skills.', icon: Mail },
                                    { title: 'Weekly Career Digest', desc: 'A summary of your growth, market trends, and recommended actions.', icon: Globe },
                                    { title: 'Interview Reminders', desc: 'Push notifications for upcoming interviews and coach sessions.', icon: Smartphone },
                                    { title: 'Community Mentions', desc: 'When someone replies to your mentor post or career thread.', icon: Bell },
                                ].map((notif, i) => (
                                    <div key={i} className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-secondary/30 border border-border/50">
                                        <div className="flex gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center border border-border">
                                                <notif.icon className="w-5 h-5 text-indigo" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm">{notif.title}</p>
                                                <p className="text-xs text-muted-foreground leading-tight">{notif.desc}</p>
                                            </div>
                                        </div>
                                        <Switch defaultChecked={i < 2} className="data-[state=checked]:bg-indigo" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="security" className="space-y-6 outline-none">
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="md:col-span-1">
                                <h3 className="text-lg font-bold mb-1">Security & Access</h3>
                                <p className="text-sm text-muted-foreground">Keep your professional data safe.</p>
                            </div>
                            <div className="md:col-span-2 glass-card p-6 space-y-6 dark:bg-slate-900/40 border-border dark:border-indigo/10">
                                <div className="space-y-4">
                                    <div className="p-4 rounded-2xl bg-secondary/30 border border-border/50 flex items-center justify-between">
                                        <div className="flex gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center border border-border">
                                                <Lock className="w-5 h-5 text-indigo" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm">Two-Factor Authentication</p>
                                                <p className="text-xs text-muted-foreground italic">Extra layer of security for your account.</p>
                                            </div>
                                        </div>
                                        <Button variant="outline" size="sm">Enable</Button>
                                    </div>

                                    <div className="space-y-4 pt-4">
                                        <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Change Password</h4>
                                        <div className="space-y-3">
                                            <Input type="password" placeholder="Current Password" className="rounded-xl bg-secondary/50 border-none h-11" />
                                            <Input type="password" placeholder="New Password" className="rounded-xl bg-secondary/50 border-none h-11" />
                                            <Input type="password" placeholder="Confirm New Password" className="rounded-xl bg-secondary/50 border-none h-11" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="appearance" className="space-y-6 outline-none">
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="md:col-span-1">
                                <h3 className="text-lg font-bold mb-1">Theme & Appearance</h3>
                                <p className="text-sm text-muted-foreground">Customize the look and feel of your dashboard.</p>
                            </div>
                            <div className="md:col-span-2 glass-card p-6 space-y-6 dark:bg-slate-900/40 border-border dark:border-indigo/10">
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs font-bold uppercase text-muted-foreground mb-4 block">Primary Accent Color</label>
                                        <div className="flex flex-wrap gap-4">
                                            {[
                                                { name: 'Mint', value: '142 70% 45%', class: 'bg-emerald-500' },
                                                { name: 'Blue', value: '221 83% 53%', class: 'bg-blue-500' },
                                                { name: 'Violet', value: '262 83% 58%', class: 'bg-violet-500' },
                                                { name: 'Amber', value: '35 92% 50%', class: 'bg-amber-500' },
                                                { name: 'Rose', value: '340 75% 55%', class: 'bg-rose-500' },
                                            ].map((theme) => (
                                                <button
                                                    key={theme.name}
                                                    onClick={() => {
                                                        document.documentElement.style.setProperty('--primary', theme.value);
                                                        document.documentElement.style.setProperty('--indigo', theme.value);
                                                        document.documentElement.style.setProperty('--ring', theme.value);
                                                        localStorage.setItem('theme_color', theme.value);
                                                    }}
                                                    className={`w-12 h-12 rounded-full ${theme.class} border-4 border-white dark:border-slate-800 shadow-sm hover:scale-110 transition-transform focus:outline-none focus:ring-2 ring-offset-2 ring-offset-background ring-primary`}
                                                    title={theme.name}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-border">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="font-bold text-sm">Reduced Motion</p>
                                                <p className="text-xs text-muted-foreground">Minimize animations for a simpler experience.</p>
                                            </div>
                                            <Switch />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabsContent>
                </motion.div>
            </Tabs >

            <div className="fixed bottom-8 right-8 z-40">
                <Button
                    onClick={handleSave}
                    className={`h-14 px-8 rounded-2xl font-bold shadow-glow-lg transition-all ${saved ? 'bg-emerald text-white' : 'bg-indigo text-white hover:scale-105'}`}
                >
                    {saved ? (
                        <>
                            <CheckCircle2 className="w-5 h-5 mr-2" /> Changes Saved
                        </>
                    ) : 'Save All Changes'}
                </Button>
            </div>
        </div >
    );
}
