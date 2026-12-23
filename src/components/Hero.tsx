import { useState } from 'react';
import { FileText, Github, Mail, ChevronDown, ChevronUp, MapPin, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Hero() {
  const [showRecruiterSummary, setShowRecruiterSummary] = useState(false);
  const { personal } = portfolioData;

  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-20 border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-6">
        {/* Hero Content */}
        <div className="max-w-3xl flex flex-col space-y-6">
          {/* Clean unboxed metadata kicker */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              {personal.location}
            </span>
            <span aria-hidden="true">·</span>
            <span>Part-time AI/ML internships · Graduate roles autumn 2027</span>
          </div>

          {/* Display Headline */}
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-950 dark:text-white" style={{ textWrap: 'balance' }}>
              {personal.name}
            </h1>
            <p className="mt-2 text-lg sm:text-xl font-semibold text-blue-600 dark:text-blue-400 tracking-tight">
              {personal.headline}
            </p>
          </div>

          {/* Lead One-Line Value Proposition */}
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {personal.valueProposition}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={personal.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="plausible-event-name=Download+Resume inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors shadow-xs"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>

            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="plausible-event-name=View+GitHub inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>View GitHub</span>
            </a>

            <a
              href="#contact"
              className="plausible-event-name=Contact+Click inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* 60-Second Recruiter Summary Toggle */}
          <div className="pt-2">
            <button
              onClick={() => setShowRecruiterSummary(!showRecruiterSummary)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              <span>Recruiter 60-second skim summary</span>
              {showRecruiterSummary ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {showRecruiterSummary && (
              <div className="mt-3 p-4 rounded-xl bg-zinc-100 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-xs space-y-2.5 transition-all">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">Target Roles: </span>
                    <span className="text-zinc-600 dark:text-zinc-400">{personal.targetRoles.join(', ')}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">Core Expertise: </span>
                    <span className="text-zinc-600 dark:text-zinc-400">
                      LangGraph, LangChain, RAG Pipelines, OpenAI GPT-4, Claude 3.5, Gemini, LangSmith, Python
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">Background: </span>
                    <span className="text-zinc-600 dark:text-zinc-400">
                      2 years industry AI Engineer at Lorvensoft Tech · MSc AI student at Heriot-Watt University, Edinburgh · Capstone Lead (Grade O)
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">Availability: </span>
                    <span className="text-zinc-600 dark:text-zinc-400">Part-time during term (20 hours/week maximum), Edinburgh or remote; AI/ML graduate roles from autumn 2027</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Full-width KPI strip below */}
        <div className="mt-14 pt-8 border-t border-zinc-200 dark:border-zinc-800/80 grid grid-cols-2 md:grid-cols-4 gap-6">
          {personal.quickStats.map((stat, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white font-mono tabular-nums tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 mt-1">
                {stat.label}
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                {stat.sublabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
