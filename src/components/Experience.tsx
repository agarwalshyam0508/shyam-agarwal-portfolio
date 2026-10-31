import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Experience() {
  const { experiences } = portfolioData;

  return (
    <section id="experience" className="py-20 border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            Work History
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Professional Experience
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            2 years developing, evaluating, and deploying production LLMs, RAG pipelines, and agentic workflows.
          </p>
        </div>

        {/* Timeline List */}
        <div className="space-y-10 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-zinc-200 dark:before:bg-zinc-800 hidden md:block">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative pl-10">
              {/* Timeline marker */}
              <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-white dark:bg-zinc-950 border-2 border-blue-600 dark:border-blue-500"></div>

              {/* Card Container */}
              <div className="p-6 sm:p-7 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 shadow-xs">
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-zinc-100 dark:border-zinc-800/80">
                  <div>
                    <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                      <span className="font-semibold text-blue-600 dark:text-blue-400">{exp.company}</span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.workType}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono font-medium text-zinc-500 dark:text-zinc-400 shrink-0">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.startDate} – {exp.endDate}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-2 shrink-0"></span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/60 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mr-1">Stack:</span>
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 text-xs font-mono text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800/70 border border-zinc-200 dark:border-zinc-700/60 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View Timeline (Simple stack) */}
        <div className="space-y-6 md:hidden">
          {experiences.map((exp) => (
            <div key={exp.id} className="p-5 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <div>
                  <h3 className="text-base font-bold text-zinc-950 dark:text-zinc-50">{exp.role}</h3>
                  <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mt-0.5">{exp.company}</p>
                </div>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
                  {exp.startDate} – {exp.endDate}
                </span>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-blue-600 mt-1.5 shrink-0"></span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap gap-1.5">
                {exp.technologies.map((tech, tIdx) => (
                  <span key={tIdx} className="px-1.5 py-0.5 text-[11px] font-mono text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
