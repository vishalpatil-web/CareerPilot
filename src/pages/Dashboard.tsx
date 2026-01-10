import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sparkles,
  Bell,
  Search,
  Home,
  Brain,
  MessageCircle,
  FileText,
  Map,
  TrendingUp,
  DollarSign,
  Award,
  Menu,
  X,
  LogOut,
  Settings,
  HelpCircle,
  Briefcase,
  Compass,
  Send,
  Globe,
  Zap,
  ArrowUpRight
} from 'lucide-react';

// Import sub-components
import MainDashboard from '@/components/dashboard/MainDashboard';
import SkillMatch from '@/components/dashboard/SkillMatch';
import CareerMentor from '@/components/dashboard/CareerMentor';
import JobMatches from '@/components/dashboard/JobMatches';
import ResumeAnalyzer from '@/components/dashboard/ResumeAnalyzer';
import LearningPath from '@/components/dashboard/LearningPath';
import MarketInsights from '@/components/dashboard/MarketInsights';
import SalaryOverview from '@/components/dashboard/SalaryOverview';
import InterviewCoach from '@/components/dashboard/InterviewCoach';
import SettingsDashboard from '@/components/dashboard/SettingsDashboard';
import HelpCenter from '@/components/dashboard/HelpCenter';
import SkillAssessment from '@/components/dashboard/SkillAssessment';
import AIAssistant from '@/components/dashboard/AIAssistant';
import { ModeToggle } from '@/components/mode-toggle';

import Community from '@/components/dashboard/Community';

const sidebarLinks = [
  { id: 'dashboard', icon: Home, label: 'Dashboard' },
  { id: 'community', icon: Globe, label: 'Community Hub' },
  { id: 'skill-match', icon: Brain, label: 'Skill Match' },
  { id: 'skills', icon: Award, label: 'Skill Assessment' },
  { id: 'mentor', icon: MessageCircle, label: 'Career Mentor' },
  { id: 'resume', icon: FileText, label: 'Resume Analyzer' },
  { id: 'jobs-match', icon: FileText, label: 'Job Matches' },
  { id: 'roadmap', icon: Map, label: 'Learning Path' },
  { id: 'market', icon: TrendingUp, label: 'Market Insights' },
  { id: 'salary', icon: DollarSign, label: 'Salary Overview' },
  { id: 'interview', icon: Award, label: 'Interview Coach' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  // Search data
  const allSearchableContent = [
    // Dashboard items
    { id: 'dashboard', label: 'Dashboard', category: 'Navigation', icon: Home, keywords: ['home', 'overview', 'main'] },

    // Skills
    { id: 'skill-match', label: 'Skill Match', category: 'Skills', icon: Brain, keywords: ['skills', 'match', 'assessment', 'level'] },
    { id: 'skills', label: 'Skill Assessment', category: 'Skills', icon: Award, keywords: ['assessment', 'evaluate', 'proficiency', 'expert'] },

    // Learning
    { id: 'roadmap', label: 'Learning Path', category: 'Learning', icon: Map, keywords: ['learning', 'course', 'roadmap', 'study', 'path'] },
    { id: 'mentor', label: 'Career Mentor', category: 'Learning', icon: MessageCircle, keywords: ['mentor', 'advice', 'guidance', 'mentor ai'] },

    // Career
    { id: 'jobs-match', label: 'Job Matches', category: 'Career', icon: FileText, keywords: ['jobs', 'matches', 'opportunities', 'suitable'] },
    { id: 'jobs', label: 'Job Tracker', category: 'Career', icon: Briefcase, keywords: ['tracker', 'applications', 'status', 'job'] },
    { id: 'interview', label: 'Interview Coach', category: 'Career', icon: Award, keywords: ['interview', 'mock', 'preparation', 'questions'] },

    // Professional
    { id: 'resume', label: 'Resume Analyzer', category: 'Professional', icon: FileText, keywords: ['resume', 'cv', 'document', 'profile'] },
    { id: 'salary', label: 'Salary Overview', category: 'Professional', icon: DollarSign, keywords: ['salary', 'compensation', 'pay', 'salary progression'] },
    { id: 'market', label: 'Market Insights', category: 'Professional', icon: TrendingUp, keywords: ['market', 'insights', 'trends', 'analytics'] },

    // Community
    { id: 'community', label: 'Community Hub', category: 'Community', icon: Globe, keywords: ['community', 'network', 'social', 'hub'] },
  ];

  // Handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setSearchResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const results = allSearchableContent.filter(item => {
      const matchLabel = item.label.toLowerCase().includes(lowerQuery);
      const matchCategory = item.category.toLowerCase().includes(lowerQuery);
      const matchKeywords = item.keywords.some(kw => kw.includes(lowerQuery));
      return matchLabel || matchCategory || matchKeywords;
    });

    setSearchResults(results);
  };

  const [userName, setUserName] = useState('Bhavesh');
  const [initials, setInitials] = useState('JD');

  useEffect(() => {
    const storedName = localStorage.getItem('user_name');
    if (storedName) {
      setUserName(storedName);
      const nameParts = storedName.split(' ');
      const computedInitials = nameParts.length > 1
        ? (nameParts[0][0] + nameParts[nameParts.length - 1][0]).toUpperCase()
        : storedName.slice(0, 2).toUpperCase();
      setInitials(computedInitials);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user_name');
    navigate('/');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <MainDashboard userName={userName.split(' ')[0]} />;
      case 'community': return <Community />;
      case 'skill-match': return <SkillMatch />;
      case 'skills': return <SkillAssessment />;
      case 'mentor': return <CareerMentor />;

      case 'jobs-match': return <JobMatches />;
      case 'roadmap': return <LearningPath />;
      case 'market': return <MarketInsights />;
      case 'salary': return <SalaryOverview />;
      case 'interview': return <InterviewCoach />;
      case 'resume': return <ResumeAnalyzer />;
      case 'settings': return <SettingsDashboard />;
      case 'help': return <HelpCenter />;
      default: return <MainDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex overflow-hidden relative">
      {/* Background Layer */}
      <div className="absolute inset-0 gradient-mesh opacity-20 dark:opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background pointer-events-none" />

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`fixed lg:relative inset-y-0 left-0 z-50 w-72 bg-card border-r border-border transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-primary rounded-xl rotate-6 group-hover:rotate-12 transition-transform duration-300 shadow-glow-sm" />
                <div className="absolute inset-0 bg-card rounded-xl flex items-center justify-center border-2 border-primary">
                  <Compass className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                  <motion.div
                    animate={{ y: [-1, 1, -1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-md flex items-center justify-center shadow-sm"
                  >
                    <Send className="w-2.5 h-2.5 text-white" />
                  </motion.div>
                </div>
              </div>
              <span className="font-['Outfit'] font-extrabold text-xl tracking-tight">
                <span className="text-foreground">Career</span>
                <span className="text-primary">Pilot</span>
              </span>
            </Link>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-2 hover:bg-muted rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 space-y-1 overflow-y-auto pt-2 custom-scrollbar">
            {sidebarLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  if ((link as any).path) {
                    navigate((link as any).path);
                  } else {
                    setActiveTab(link.id);
                  }
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 group relative ${activeTab === link.id
                  ? 'bg-primary text-white shadow-glow-sm font-semibold'
                  : 'text-muted-foreground hover:bg-secondary hover:text-primary'
                  }`}
              >
                <link.icon className={`w-5 h-5 ${activeTab === link.id ? 'text-white' : 'group-hover:text-primary'} transition-colors`} />
                <span className="text-sm">{link.label}</span>
                {(link as any).isNew && (
                  <Badge className="ml-auto bg-emerald/80 text-white text-[9px] py-0 h-4">NEW</Badge>
                )}
                {activeTab === link.id && (
                  <motion.div layoutId="active" className="ml-auto w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </button>
            ))}
          </nav>

          {/* Footer Navigation */}
          <div className="px-4 py-4 border-t border-border space-y-1">
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-4 py-2 text-sm rounded-xl transition-all ${activeTab === 'settings'
                ? 'bg-primary text-white shadow-glow-sm'
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
            <button
              onClick={() => setActiveTab('help')}
              className={`w-full flex items-center gap-3 px-4 py-2 text-sm rounded-xl transition-all ${activeTab === 'help'
                ? 'bg-primary text-white shadow-glow-sm'
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
            >
              <HelpCircle className="w-4 h-4" />
              Help Center
            </button>
          </div>

          {/* User Profile */}
          <div className="p-4 border-t border-border mt-auto">
            <div className="glass-card p-3 mb-3 bg-primary/5 border-primary/10">
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="font-bold text-primary">Level 2</span>
                <span className="text-muted-foreground">1250 / 2000 XP</span>
              </div>
              <div className="h-1.5 w-full bg-primary/10 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[62%] rounded-full" />
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 p-3 rounded-2xl bg-secondary/30 border border-transparent hover:border-border transition-all cursor-pointer group text-left"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white font-bold shadow-sm shrink-0">
                {initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm truncate">{userName}</p>
                <p className="text-[10px] text-muted-foreground truncate uppercase font-bold tracking-wider">Premium Plan</p>
              </div>
              <LogOut className="w-4 h-4 text-muted-foreground group-hover:text-destructive transition-colors shrink-0" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="sticky top-0 z-30 h-20 bg-background/80 backdrop-blur-xl border-b border-border px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-secondary rounded-xl transition-all"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search resources, jobs, advice..."
                onClick={() => setSearchOpen(true)}
                className="w-64 xl:w-96 h-10 pl-10 pr-4 rounded-xl bg-muted border border-border focus:ring-2 focus:ring-primary/50 outline-none transition-all text-sm cursor-pointer hover:bg-secondary"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2.5 rounded-xl hover:bg-muted transition-all group">
              <Bell className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-white" />
            </button>

            <ModeToggle />

            <div className="h-8 w-[1px] bg-border mx-1 hidden sm:block" />

            <div className="hidden sm:flex flex-col items-end">
              <p className="text-xs font-bold text-foreground">{userName}</p>
              <Badge variant="outline" className="bg-primary/10 text-primary text-[9px] py-0 h-4 border-primary/20 leading-none">VERIFIED</Badge>
            </div>

            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold cursor-pointer hover:shadow-glow-sm transition-all shadow-sm">
              {initials}
            </div>
          </div>
        </header>

        {/* Scrollable Content View */}
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50/30">
          <div className="max-w-7xl mx-auto p-4 md:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Quick Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-md"
              onClick={() => setSearchOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="w-full max-w-2xl bg-card border border-border rounded-2xl shadow-glow-lg overflow-hidden relative z-10"
            >
              <div className="p-4 border-b border-border flex items-center gap-3">
                <Search className="w-5 h-5 text-muted-foreground" />
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setSearchOpen(false);
                    if (e.key === 'Enter' && searchResults.length > 0) {
                      setActiveTab(searchResults[0].id);
                      setSearchOpen(false);
                      setSearchQuery('');
                    }
                  }}
                  placeholder="Type a command or search... (e.g. 'resume', 'salary', 'interview')"
                  className="flex-1 bg-transparent border-none outline-none text-lg"
                />
                <Badge variant="outline" className="text-[10px] py-0 px-1.5 h-5">ESC</Badge>
              </div>
              <div className="max-h-[60vh] overflow-y-auto p-4 custom-scrollbar">
                {searchQuery.trim() === '' ? (
                  <>
                    <div className="px-2 py-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Quick Navigation</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {allSearchableContent.map(item => (
                        <button
                          key={item.id}
                          onClick={() => {
                            setActiveTab(item.id);
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors text-left group"
                        >
                          <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-sm">{item.label}</div>
                            <div className="text-[10px] text-muted-foreground">{item.category}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                ) : searchResults.length > 0 ? (
                  <>
                    <div className="px-2 py-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Search Results ({searchResults.length})</div>
                    {searchResults.map((item, index) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className={`w-full flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors text-left group ${index === 0 ? 'bg-primary/10' : ''}`}
                      >
                        <div className="p-2 rounded-lg bg-primary/20 text-primary group-hover:scale-110 transition-transform">
                          <item.icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-sm">{item.label}</div>
                          <div className="text-[10px] text-muted-foreground">{item.category}</div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Search className="w-12 h-12 text-muted-foreground/30 mb-3" />
                    <p className="text-muted-foreground font-medium">No results found for "{searchQuery}"</p>
                    <p className="text-[12px] text-muted-foreground/70 mt-1">Try searching for skills, jobs, or learning paths</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI Assistant Floating Widget */}
      <AIAssistant />
    </div>
  );
}
