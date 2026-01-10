import { motion } from 'framer-motion';
import {
  Brain,
  MessageCircle,
  Briefcase,
  Map,
  TrendingUp,
  DollarSign,
  Award
} from 'lucide-react';

const agents = [
  {
    icon: Brain,
    name: 'Skill-Match Engine',
    description: 'AI matches your profile to ideal job roles with confidence scores',
    color: 'from-indigo to-indigo-light',
    stats: '98% accuracy',
  },
  {
    icon: MessageCircle,
    name: 'Career Mentor',
    description: 'Chat with a wise, supportive AI mentor for guidance',
    color: 'from-cyan to-emerald',
    stats: '24/7 support',
  },
  {
    icon: Briefcase,
    name: 'Job Tracker',
    description: 'Manage your job applications, interview status & hiring pipeline',
    color: 'from-purple to-indigo',
    stats: 'Personal pipeline',
  },
  {
    icon: Map,
    name: 'Learning Roadmap',
    description: 'Get personalized courses, skills & milestone timelines',
    color: 'from-emerald to-cyan',
    stats: 'Custom paths',
  },
  {
    icon: TrendingUp,
    name: 'Market Insights',
    description: 'Visual charts showing demand, growth & hiring trends',
    color: 'from-coral to-gold',
    stats: 'Real-time data',
  },
  {
    icon: DollarSign,
    name: 'Salary Overview',
    description: 'Median salary, demand scores & regional variations',
    color: 'from-gold to-emerald',
    stats: 'Global data',
  },
  {
    icon: Award,
    name: 'Interview Coach',
    description: 'Practice questions, confidence tips & personalized feedback',
    color: 'from-indigo to-purple',
    stats: '1000+ questions',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function AIAgentsSection() {
  return (
    <section id="agents" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh opacity-30 dark:opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Brain className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Multi-AI System</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Your Team of AI Agents</span>
          </h2>

          <p className="text-lg text-muted-foreground">
            Seven specialized AI assistants working together to guide your career journey.
            Each agent brings unique expertise to help you succeed.
          </p>
        </motion.div>

        {/* Agents Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {agents.map((agent, index) => (
            <motion.div
              key={agent.name}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group glass-card p-6 hover:shadow-glow transition-all duration-300 cursor-pointer"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${agent.color} flex items-center justify-center mb-4 group-hover:shadow-glow transition-shadow`}>
                <agent.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="font-display font-semibold text-lg mb-2 transition-all">
                {agent.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {agent.description}
              </p>

              {/* Stats Badge */}
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-secondary/50 text-xs font-medium text-secondary-foreground">
                {agent.stats}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
