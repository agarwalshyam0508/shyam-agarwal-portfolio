import { GraduationCap, Award, BookOpen, Users, MapPin, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Education() {
  const { education, research, certifications, community } = portfolioData;

  return (
    <section id="education" className="py-20 border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            Academic Background
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Education & Research
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Postgraduate artificial intelligence studies, undergraduate engineering leadership, and conference research output.
          </p>
        </div>

        {/* Degrees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.startDate} – {edu.endDate}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                    {edu.institution}
                  </p>
                  <p className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    <MapPin className="w-3 h-3" />
                    {edu.location}
                    {edu.grade && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-zinc-700 dark:text-zinc-300">{edu.grade}</span>
                      </>
                    )}
                  </p>
                </div>

                {edu.highlight && (
                  <div className="mt-4 p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-100 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300">
                    <span className="font-semibold text-zinc-900 dark:text-white">Leadership Highlight: </span>
                    {edu.highlight}
                  </div>
                )}

                {/* Course Modules */}
                <div className="mt-4">
                  <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-300 uppercase tracking-wider block mb-2">
                    Relevant Coursework
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.relevantModules.map((mod, mIdx) => (
                      <span
                        key={mIdx}
                        className="px-2 py-0.5 text-xs text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/60 rounded"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Research Paper Spotlight */}
        <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-blue-900/10 via-zinc-900/40 to-indigo-900/10 dark:from-blue-950/30 dark:via-zinc-900/60 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-900/40 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                Research Output (In Progress)
              </span>
            </div>
            <span className="text-xs font-mono font-medium text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-950/80 px-2.5 py-1 rounded-md w-fit">
              {research.status}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-zinc-950 dark:text-white">
            "{research.title}"
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-medium">
            {research.coAuthors} · {research.targetVenue}
          </p>
          <p className="mt-3 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {research.description}
          </p>
        </div>

        {/* Certifications & Community */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Certifications */}
          <div className="lg:col-span-8 p-6 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-bold text-zinc-950 dark:text-white uppercase tracking-wider">
                Technical Certifications
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-100 dark:border-zinc-800 flex flex-col justify-between"
                >
                  <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-200">
                    {cert.title}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    {cert.issuer}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Community */}
          <div className="lg:col-span-4 p-6 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-4 h-4 text-blue-500" />
                <h3 className="text-sm font-bold text-zinc-950 dark:text-white uppercase tracking-wider">
                  Community Leadership
                </h3>
              </div>
              {community.map((comm, idx) => (
                <div key={idx} className="space-y-1.5">
                  <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {comm.organization}
                  </h4>
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-medium block">
                    {comm.role}
                  </span>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-1">
                    {comm.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
