import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  Briefcase,
  Code,
  Palette,
  TrendingUp,
  Users,
  Heart,
  Lightbulb,
  Target,
  Upload,
  CheckCircle
} from 'lucide-react';

const steps = [
  { id: 1, title: 'Education', description: 'Tell us about your background' },
  { id: 2, title: 'Skills', description: 'What are you good at?' },
  { id: 3, title: 'Interests', description: 'What excites you?' },
  { id: 4, title: 'Goals', description: 'Where do you want to go?' },
];

const educationOptions = [
  { id: 'high-school', label: 'High School', icon: GraduationCap },
  { id: 'bachelors', label: "Bachelor's Degree", icon: GraduationCap },
  { id: 'masters', label: "Master's Degree", icon: GraduationCap },
  { id: 'phd', label: 'PhD', icon: GraduationCap },
  { id: 'bootcamp', label: 'Bootcamp', icon: Code },
  { id: 'self-taught', label: 'Self-taught', icon: Lightbulb },
];

const skillOptions = [
  'JavaScript', 'Python', 'React', 'Data Analysis', 'UI/UX Design',
  'Project Management', 'Marketing', 'Communication', 'Leadership',
  'Problem Solving', 'Machine Learning', 'Cloud Computing', 'Sales',
  'Content Writing', 'Video Editing', 'Financial Analysis',
];

const interestOptions = [
  { id: 'tech', label: 'Technology', icon: Code, color: 'from-indigo to-cyan' },
  { id: 'design', label: 'Design', icon: Palette, color: 'from-purple to-indigo' },
  { id: 'business', label: 'Business', icon: Briefcase, color: 'from-emerald to-cyan' },
  { id: 'finance', label: 'Finance', icon: TrendingUp, color: 'from-gold to-coral' },
  { id: 'healthcare', label: 'Healthcare', icon: Heart, color: 'from-coral to-purple' },
  { id: 'education', label: 'Education', icon: GraduationCap, color: 'from-cyan to-emerald' },
  { id: 'social', label: 'Social Impact', icon: Users, color: 'from-indigo to-purple' },
  { id: 'creative', label: 'Creative Arts', icon: Lightbulb, color: 'from-purple to-coral' },
];

const goalOptions = [
  { id: 'new-job', label: 'Find a new job', description: 'Looking for new opportunities' },
  { id: 'career-change', label: 'Change careers', description: 'Transition to a new field' },
  { id: 'upskill', label: 'Learn new skills', description: 'Grow in current role' },
  { id: 'promotion', label: 'Get promoted', description: 'Advance in my career' },
  { id: 'freelance', label: 'Start freelancing', description: 'Work independently' },
  { id: 'startup', label: 'Build a startup', description: 'Start my own company' },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [education, setEducation] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [interests, setInterests] = useState<string[]>([]);
  const [goals, setGoals] = useState<string[]>([]);

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleSkill = (skill: string) => {
    setSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const toggleInterest = (interest: string) => {
    setInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const toggleGoal = (goal: string) => {
    setGoals(prev =>
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    );
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh opacity-50" />

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo to-cyan flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl">
              <span className="text-foreground">CareerPilot</span>
            </span>
          </div>

          <Button variant="ghost" onClick={() => navigate('/dashboard')}>
            Skip for now
          </Button>
        </div>

        {/* Progress */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${currentStep >= step.id
                    ? 'bg-gradient-to-br from-indigo to-cyan text-white'
                    : 'bg-secondary text-muted-foreground'
                  }`}>
                  {currentStep > step.id ? <CheckCircle className="w-5 h-5" /> : step.id}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 sm:w-24 h-1 mx-2 rounded-full transition-all ${currentStep > step.id ? 'bg-gradient-to-r from-indigo to-cyan' : 'bg-secondary'
                    }`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold">{steps[currentStep - 1].title}</h2>
            <p className="text-muted-foreground">{steps[currentStep - 1].description}</p>
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {educationOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setEducation(option.id)}
                      className={`glass-card p-6 text-left transition-all hover:shadow-lg ${education === option.id
                          ? 'ring-2 ring-indigo shadow-glow-primary'
                          : ''
                        }`}
                    >
                      <option.icon className={`w-8 h-8 mb-3 ${education === option.id ? 'text-indigo' : 'text-muted-foreground'}`} />
                      <p className="font-semibold">{option.label}</p>
                    </button>
                  ))}
                </div>

                <div className="glass-card p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Upload className="w-5 h-5 text-indigo" />
                    <span className="font-semibold">Upload Resume (Optional)</span>
                  </div>
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-indigo/50 transition-colors cursor-pointer">
                    <p className="text-muted-foreground">Drag & drop your resume or click to browse</p>
                    <p className="text-sm text-muted-foreground mt-2">PDF, DOC, DOCX (Max 10MB)</p>
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <p className="text-center text-muted-foreground mb-4">
                  Select all the skills you have (minimum 3)
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  {skillOptions.map((skill) => (
                    <Badge
                      key={skill}
                      variant={skills.includes(skill) ? 'default' : 'outline'}
                      className={`px-4 py-2 text-sm cursor-pointer transition-all hover:scale-105 ${skills.includes(skill)
                          ? 'bg-gradient-to-r from-indigo to-cyan border-transparent'
                          : 'hover:border-indigo'
                        }`}
                      onClick={() => toggleSkill(skill)}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="text-center">
                  <Input
                    placeholder="Add a custom skill..."
                    className="max-w-sm mx-auto"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.currentTarget.value) {
                        toggleSkill(e.currentTarget.value);
                        e.currentTarget.value = '';
                      }
                    }}
                  />
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <p className="text-center text-muted-foreground mb-4">
                  What fields interest you the most?
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {interestOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => toggleInterest(option.id)}
                      className={`glass-card p-6 text-center transition-all hover:shadow-lg group ${interests.includes(option.id)
                          ? 'ring-2 ring-indigo shadow-glow-primary'
                          : ''
                        }`}
                    >
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${option.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                        <option.icon className="w-7 h-7 text-white" />
                      </div>
                      <p className="font-semibold">{option.label}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <p className="text-center text-muted-foreground mb-4">
                  What are your career goals?
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {goalOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => toggleGoal(option.id)}
                      className={`glass-card p-6 text-left transition-all hover:shadow-lg ${goals.includes(option.id)
                          ? 'ring-2 ring-indigo shadow-glow-primary'
                          : ''
                        }`}
                    >
                      <Target className={`w-6 h-6 mb-3 ${goals.includes(option.id) ? 'text-indigo' : 'text-muted-foreground'}`} />
                      <p className="font-semibold mb-1">{option.label}</p>
                      <p className="text-sm text-muted-foreground">{option.description}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-12">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>

            <Button
              variant="hero"
              onClick={handleNext}
              className="gap-2"
            >
              {currentStep === 4 ? 'Complete Setup' : 'Continue'}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
