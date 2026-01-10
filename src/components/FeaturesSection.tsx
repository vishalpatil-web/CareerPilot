import { motion } from 'framer-motion';
import { Zap, Target, BookOpen, Globe, Shield, Rocket } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Smart Job Matching',
    description: 'AI analyzes your skills & goals to find perfectly matched opportunities',
    gradient: 'from-indigo to-cyan',
  },
  {
    icon: BookOpen,
    title: 'Learning Pathways',
    description: 'Personalized course recommendations with progress tracking',
    gradient: 'from-cyan to-emerald',
  },
  {
    icon: Zap,
    title: 'Skill Gap Analysis',
    description: 'Identify missing skills and get actionable improvement plans',
    gradient: 'from-purple to-indigo',
  },
  {
    icon: Globe,
    title: 'Global Insights',
    description: 'Real-time market data from industries worldwide',
    gradient: 'from-emerald to-cyan',
  },
  {
    icon: Shield,
    title: 'UN SDG-8 Aligned',
    description: 'Promoting decent work and economic growth for all',
    gradient: 'from-gold to-coral',
  },
  {
    icon: Rocket,
    title: 'Career Growth',
    description: 'Track your progress and celebrate every milestone',
    gradient: 'from-coral to-purple',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Everything You Need to Succeed</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive toolkit designed to empower students and professionals
            in their career journey.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="glass-card p-8 h-full hover:shadow-lg transition-all duration-300 group-hover:-translate-y-2">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="font-display font-semibold text-xl mb-3">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
