import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Search, Filter, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  skills: string[];
  salary?: string;
}

const sampleJobs: Job[] = [
  { id: '1', title: 'Frontend Engineer', company: 'TechCorp', location: 'Remote', skills: ['React', 'TypeScript', 'CSS'], salary: '₹8L - 12L' },
  { id: '2', title: 'Full Stack Engineer', company: 'StartupXYZ', location: 'Hybrid', skills: ['Node.js', 'React', 'PostgreSQL'], salary: '₹10L - 15L' },
  { id: '3', title: 'UI Engineer', company: 'Designly', location: 'Bangalore', skills: ['React', 'Figma', 'Accessibility'], salary: '₹7L - 11L' },
  { id: '4', title: 'Software Engineer II', company: 'GlobalSoft', location: 'Remote', skills: ['TypeScript', 'System Design', 'React'], salary: '₹12L - 18L' },
];

// Simple matcher that computes match% by counting overlapping skills
function computeMatchPercent(userSkills: string[], jobSkills: string[]) {
  if (!userSkills.length) return 30;
  const matched = jobSkills.filter(s => userSkills.map(u => u.toLowerCase()).includes(s.toLowerCase())).length;
  const percent = Math.round((matched / jobSkills.length) * 100);
  // base floor for minimal match
  return Math.max(30, percent);
}

export default function JobMatches() {
  const [userSkills, setUserSkills] = useState<string[]>(['React', 'TypeScript']);
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    // In real app, fetch from API. Here we use sample data and compute match percent.
    const augmented = sampleJobs.map(j => ({ ...j, match: computeMatchPercent(userSkills, j.skills) } as any));
    setJobs(augmented.sort((a: any, b: any) => b.match - a.match));
  }, [userSkills]);

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl lg:text-3xl font-bold mb-1">Job Matches</h1>
          <p className="text-muted-foreground">Jobs matched to your skills — quick view and match score.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="w-4 h-4" /> Filters
          </Button>
          <Button className="bg-indigo text-white" size="sm">
            <Search className="w-4 h-4 mr-2" /> Refresh
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {jobs.map((job: any) => (
            <motion.div key={job.id} className="glass-card p-4 flex items-center justify-between" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-secondary flex items-center justify-center">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">{job.company} • {job.location}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.skills.map((s: string) => (
                    <Badge key={s} className="text-[11px] py-0 h-6">{s}</Badge>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="font-bold text-lg">{job.match}%</div>
                <div className="text-sm text-muted-foreground">Match Score</div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="text-indigo">Save</Button>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"><ExternalLink className="w-4 h-4" /> Apply</a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div>
          <div className="glass-card p-4">
            <h4 className="font-bold mb-2">Your Skills</h4>
            <div className="space-y-2">
              {userSkills.map((s, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm">{s}</span>
                  <Button variant="outline" size="sm" onClick={() => setUserSkills(prev => prev.filter(x => x !== s))}>Remove</Button>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <input
                type="text"
                placeholder="Add skill (press Enter)"
                onKeyDown={(e) => {
                  const val = (e.target as HTMLInputElement).value.trim();
                  if (e.key === 'Enter' && val) {
                    e.preventDefault();
                    setUserSkills(prev => Array.from(new Set([...prev, val])));
                    (e.target as HTMLInputElement).value = '';
                  }
                }}
                className="w-full bg-background border border-border rounded-xl px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
