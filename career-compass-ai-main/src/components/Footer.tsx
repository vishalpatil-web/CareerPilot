import { Link } from 'react-router-dom';
import { Sparkles, Twitter, Linkedin, Github, Mail } from 'lucide-react';

const footerLinks = {
  product: [
    { name: 'Features', href: '#features' },
    { name: 'AI Agents', href: '#agents' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Roadmap', href: '#' },
  ],
  resources: [
    { name: 'Documentation', href: '#' },
    { name: 'Career Blog', href: '#' },
    { name: 'Skill Guides', href: '#' },
    { name: 'API', href: '#' },
  ],
  company: [
    { name: 'About', href: '#about' },
    { name: 'Careers', href: '#' },
    { name: 'Privacy', href: '#' },
    { name: 'Terms', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-card/50 border-t border-border backdrop-blur-xl py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-glow-sm">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="font-display font-bold text-2xl text-foreground">
                CareerPilot
              </span>
            </Link>
            <p className="text-muted-foreground mb-8 max-w-sm font-medium leading-relaxed">
              AI-powered career guidance aligned with UN SDG-8.
              Empowering students and professionals worldwide.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-11 h-11 rounded-2xl bg-secondary flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all shadow-sm"
                >
                  <Icon className="w-5 h-5 text-muted-foreground transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-6 text-foreground uppercase text-xs tracking-[0.2em]">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-foreground uppercase text-xs tracking-[0.2em]">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm font-medium">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-foreground uppercase text-xs tracking-[0.2em]">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-background/70 hover:text-background transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground font-medium">
            © 2025 CareerPilot AI. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
            Aligned with <span className="text-lg">🌍</span> UN SDG-8: Decent Work & Economic Growth
          </p>
        </div>
      </div>
    </footer>
  );
}
