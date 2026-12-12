import { Link } from 'react-router-dom';
import { profile, navItems } from '@/data/portfolio';
import { ArrowUp, GraduationCap, Database, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/90 bg-slate-900 text-slate-300 py-7 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-5 border-b border-slate-800">
          {/* Brand & Short Bio */}
          <div className="space-y-2 max-w-md">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-sky-500 to-blue-600 text-white font-['Sora'] font-extrabold text-sm flex items-center justify-center">
                J
              </div>
              <span className="font-['Sora'] font-bold text-base text-white tracking-tight">
                Md. Abu Johab<span className="text-sky-400">.</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              CSE Graduate, PUST · Researching hyperspectral imaging, spectroscopy, explainable AI, and Agentic-AI.
            </p>
          </div>

          {/* Compact Navigation Links */}
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400 font-medium">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path} className="hover:text-sky-400 transition-colors">
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-2">
            {profile.scholar && (
              <a
                href={profile.scholar}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Scholar"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-sky-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-700/80"
              >
                <GraduationCap size={14} />
              </a>
            )}
            {profile.kaggle && (
              <a
                href={profile.kaggle}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaggle"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-sky-500 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-700/80"
              >
                <Database size={14} />
              </a>
            )}
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-700/80"
              >
                <Github size={14} />
              </a>
            )}
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-700/80"
              >
                <Linkedin size={14} />
              </a>
            )}
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-red-500 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-700/80"
              >
                <Mail size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700/80 text-xs font-semibold"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
