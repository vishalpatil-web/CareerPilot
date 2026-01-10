import { motion } from 'framer-motion';
import { Target, Lightbulb, Zap, Globe, Heart, Shield, Users, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
    {
        icon: <Target className="w-6 h-6 text-primary" />,
        title: "Meaningful Personalization",
        description: "Our AI models understand your unique career goals, values, and preferences to provide truly tailored recommendations."
    },
    {
        icon: <Lightbulb className="w-6 h-6 text-primary" />,
        title: "Guided Coaching",
        description: "Receive real-time feedback and actionable advice throughout your job search journey, from application to interview."
    },
    {
        icon: <Zap className="w-6 h-6 text-primary" />,
        title: "Automate Burdensome Work",
        description: "Let our AI agents handle the repetitive tasks like tracking applications and finding relevant opportunities."
    },
    {
        icon: <Globe className="w-6 h-6 text-primary" />,
        title: "Global Reach",
        description: "Access opportunities from across the globe, tailored specifically to your skill set and aspirations."
    }
];

const values = [
    {
        title: "Career-First",
        description: "We prioritize your long-term career growth over short-term job placements.",
        icon: <Target className="w-5 h-5" />
    },
    {
        title: "Radical Transparency",
        description: "We provide clear insights into why certain jobs match your profile and how you can improve.",
        icon: <Search className="w-5 h-5" />
    },
    {
        title: "Deep Empathy",
        description: "We understand that job hunting is stressful; our tools are built to support you emotionally and professionally.",
        icon: <Heart className="w-5 h-5" />
    },
    {
        title: "Integrity",
        description: "Your data is yours. We maintain the highest standards of privacy and ethical AI practices.",
        icon: <Shield className="w-5 h-5" />
    }
];

const founders = [
    {
        name: "Eric Cheng",
        role: "Co-Founder & CEO",
        image: "/images/about/founder_eric.png",
        bio: [
            "MS in CS from Carnegie Mellon University",
            "Ex-Software Engineer at Google, passionate about building AI tools that empower individuals.",
            "Recognized in Forbes 30 Under 30 for his contributions to the future of work."
        ],
        linkedin: "https://linkedin.com"
    },
    {
        name: "Ethan Zheng",
        role: "Co-Founder & CTO",
        image: "/images/about/founder_ethan.png",
        bio: [
            "PhD in AI from Stanford University",
            "Pioneer in Natural Language Processing and personalized recommendation systems.",
            "Committed to making advanced AI accessible to everyone for career advancement."
        ],
        linkedin: "https://linkedin.com"
    }
];

export default function AboutUs() {
    return (
        <div className="pt-24 pb-16">
            {/* Hero Banner */}
            <section className="container mx-auto px-4 mb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative rounded-[2rem] overflow-hidden bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 h-[240px] flex items-center justify-center shadow-2xl"
                >
                    <div className="flex flex-col md:flex-row items-center gap-4 bg-white/95 rounded-full px-8 py-4 shadow-xl border border-white/20">
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-800">The Future of</h2>
                        <div className="bg-black text-white rounded-full px-8 py-3 flex items-center gap-4 min-w-[280px]">
                            <span className="text-xl md:text-2xl font-bold flex-1">Job Search</span>
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                <Search className="w-5 h-5" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Mission */}
            <section className="container mx-auto px-4 mb-24 text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto"
                >
                    <h2 className="text-4xl font-bold mb-6 text-foreground">Our Mission</h2>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        We empower you with equal opportunities to build your dream career. At Career Pilot, we believe everyone deserves a career companion that understands their potential and guides them toward meaningful work.
                    </p>
                </motion.div>
            </section>

            {/* How we're fixing it */}
            <section className="container mx-auto px-4 mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">How We're Fixing The Job Space</h2>
                    <p className="text-muted-foreground">In order to fulfill our mission, we created these value pillars.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-secondary/30 backdrop-blur-sm p-8 rounded-3xl border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg group"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Why We Started / Story */}
            <section className="container mx-auto px-4 mb-32">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-emerald-50 dark:bg-emerald-950/20 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden"
                >
                    <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
                        <div>
                            <span className="text-6xl text-emerald-400 opacity-50 font-serif leading-none italic block mb-6">“</span>
                            <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-slate-900 dark:text-slate-100">Why We Started Career Pilot</h2>
                            <div className="space-y-6 text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                                <p>
                                    In 2024, the job market was broken. We saw countless talented people struggling with outdated job boards and biased recruitment processes. We wanted to build something different.
                                </p>
                                <p>
                                    Technology should empower people, not gatekeep them. By leveraging the latest AI advances, we created a platform that looks beyond the resume to find the person.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="rounded-3xl overflow-hidden shadow-2xl relative">
                                <img src="/images/about/team.png" alt="Our Team" className="w-full h-auto" />
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-6 py-2 rounded-full font-bold shadow-lg text-sm whitespace-nowrap">
                                    First Day @ Career Pilot
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Our Values */}
            <section className="container mx-auto px-4 mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Our Values</h2>
                    <p className="text-muted-foreground">These core values guide the way our team works.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {values.map((value, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 rounded-3xl border border-border bg-card shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center mb-6 text-primary">
                                {value.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Founders */}
            <section className="container mx-auto px-4 mb-32">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Founders</h2>
                    <p className="text-muted-foreground text-lg">We are a small and mighty team of AI pioneers.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {founders.map((founder, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-card rounded-[2.5rem] border border-border overflow-hidden shadow-lg hover:shadow-xl transition-all"
                        >
                            <div className="p-8 md:p-10">
                                <div className="flex items-center gap-6 mb-8">
                                    <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/20 shadow-md">
                                        <img src={founder.image} alt={founder.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold">{founder.name}</h3>
                                        <p className="text-primary font-semibold">{founder.role}</p>
                                    </div>
                                    <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="ml-auto p-2 bg-secondary rounded-full hover:bg-primary/20 transition-colors">
                                        <Globe className="w-6 h-6 text-primary" />
                                    </a>
                                </div>
                                <div className="space-y-4">
                                    {founder.bio.map((point, i) => (
                                        <div key={i} className="bg-secondary/50 p-4 rounded-2xl text-sm leading-relaxed font-medium text-foreground border border-border/50">
                                            {point}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-foreground text-background py-16 px-8 rounded-[3rem] shadow-2xl"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-8">Join Career Pilot Now For Free</h2>
                    <Button variant="hero" size="xl" className="rounded-full px-12 py-8 text-xl">
                        Get Started
                    </Button>
                </motion.div>
            </section>
        </div>
    );
}
