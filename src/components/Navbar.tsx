import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Sparkles, Compass, Send } from 'lucide-react';
import { ModeToggle } from './mode-toggle';

const navLinks = [
  { name: 'Features', href: '#features' },
  { name: 'AI Agents', href: '#agents' },
  { name: 'Jobs', to: '/jobs' },
  { name: 'About', to: '/about' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isLanding = location.pathname === '/';
  const showFullNav = ['/', '/jobs', '/about'].includes(location.pathname);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-4 mt-4">
        <div className="glass-card px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-primary rounded-xl rotate-6 group-hover:rotate-12 transition-transform duration-300 shadow-glow-sm" />
                <div className="absolute inset-0 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center border-2 border-primary">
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
              <span className="font-['Outfit'] font-extrabold text-2xl tracking-tight">
                <span className="text-foreground">Career</span>
                <span className="text-primary">Pilot</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {showFullNav && navLinks.map((link) => (
                link.to ? (
                  <Link
                    key={link.name}
                    to={link.to}
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={isLanding ? link.href : `/${link.href}`}
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                  </a>
                )
              ))}
              {!showFullNav && (
                <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors hover:underline">
                  Back to Home
                </Link>
              )}
            </div>

            {/* Desktop Auth & Theme */}
            <div className="hidden md:flex items-center gap-3">
              <ModeToggle />
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="hero" size="sm">
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-secondary transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pt-4 border-t border-border"
            >
              <div className="flex flex-col gap-4">
                {showFullNav && navLinks.map((link) => (
                  link.to ? (
                    <Link
                      key={link.name}
                      to={link.to}
                      onClick={() => setIsOpen(false)}
                      className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      key={link.name}
                      href={isLanding ? link.href : `/${link.href}`}
                      onClick={() => setIsOpen(false)}
                      className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                    >
                      {link.name}
                    </a>
                  )
                ))}
                {!showFullNav && (
                  <Link
                    to="/"
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                  >
                    Home
                  </Link>
                )}
                <div className="flex flex-col gap-2 pt-4 border-t border-border">
                  <div className="flex items-center justify-between px-2 mb-2">
                    <span className="text-sm font-medium text-muted-foreground">Theme</span>
                    <ModeToggle />
                  </div>
                  <Link to="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="ghost" className="w-full">
                      Login
                    </Button>
                  </Link>
                  <Link to="/signup" onClick={() => setIsOpen(false)}>
                    <Button variant="hero" className="w-full">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
