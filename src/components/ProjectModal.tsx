import { useEffect } from 'react';
import { X, Github, ExternalLink, CheckCircle, Layers, AlertCircle } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/80 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-5 right-5 p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="pr-8">
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            {project.categoryLabel}
          </span>
          <h3 id="modal-title" className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white mt-1">
            {project.title}
          </h3>
        </div>

        {/* Content sections */}
        <div className="mt-6 space-y-6 text-sm">
          {/* Problem Statement */}
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2 font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              <span>The Problem</span>
            </div>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {project.problem}
            </p>
          </div>

          {/* Solution & Implementation */}
          <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2 font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
              <Layers className="w-4 h-4 text-blue-500" />
              <span>Solution & Technical Design</span>
            </div>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {project.solution}
            </p>
          </div>

          {/* Architecture Highlights */}
          <div>
            <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
              System Architecture & Key Components
            </h4>
            <ul className="space-y-2 text-zinc-600 dark:text-zinc-300">
              {project.architectureDetails.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm">
                  <CheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Outcome & Metrics */}
          <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/40">
            <h4 className="font-semibold text-blue-900 dark:text-blue-300 text-xs sm:text-sm uppercase tracking-wider mb-1">
              Measurable Outcome & Evaluation
            </h4>
            <p className="text-zinc-800 dark:text-zinc-200 font-medium text-xs sm:text-sm leading-relaxed">
              {project.keyOutcome}
            </p>
          </div>

          {/* Tech Stack Chips */}
          <div>
            <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 text-xs uppercase tracking-wider mb-2">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-5 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
          >
            Close
          </button>

          <div className="flex items-center gap-3">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors shadow-xs"
            >
              <Github className="w-3.5 h-3.5" />
              <span>View Repository</span>
            </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
