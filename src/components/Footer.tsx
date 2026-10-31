import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-zinc-950 text-zinc-400 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs">
        {/* Left: Copyright & Title */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-1 sm:gap-3 text-center sm:text-left">
          <span className="font-semibold text-zinc-200">
            {portfolioData.personal.name}
          </span>
          <span className="hidden sm:inline" aria-hidden="true">·</span>
          <span>AI Engineer (LLMs, RAG & Autonomous Agents)</span>
          <span className="hidden sm:inline" aria-hidden="true">·</span>
          <span className="text-zinc-500">© 2026. All rights reserved.</span>
        </div>

        {/* Right: Quick Links & Back to Top */}
        <div className="flex items-center gap-6">
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="hover:text-white transition-colors"
          >
            Email
          </a>
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            className="p-1.5 rounded-md hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
