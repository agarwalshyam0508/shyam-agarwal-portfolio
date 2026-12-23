import { useState } from 'react';
import { Mail, Linkedin, Github, Phone, MapPin, Copy, Check, FileText, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const { personal } = portfolioData;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-20 border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            Get in Touch
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Let's build intelligent, scalable AI systems together
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            MSc Artificial Intelligence at Heriot-Watt, completing September 2027. Available part-time during term (20 hours/week maximum), Edinburgh or remote, and interested in AI/ML graduate roles starting autumn 2027.
          </p>
        </div>

        {/* Contact Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Card with Copy button */}
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Email Directly</span>
              <p className="text-sm font-semibold text-zinc-950 dark:text-white mt-1 break-all">
                {personal.email}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <a
                href={`mailto:${personal.email}`}
                className="plausible-event-name=Send+Email flex-1 py-2 text-center text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors shadow-xs"
              >
                Send Email
              </a>
              <button
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="plausible-event-name=Copy+Email p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-zinc-100 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
                title="Copy email to clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            {copied && (
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-2">
                Copied to clipboard!
              </p>
            )}
          </div>

          {/* LinkedIn Card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                <Linkedin className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Professional Network</span>
              <p className="text-sm font-semibold text-zinc-950 dark:text-white mt-1">
                Shyam Agarwal
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                LinkedIn Profile & Recommendations
              </p>
            </div>

            <div className="mt-6">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="plausible-event-name=Connect+LinkedIn inline-flex items-center justify-center gap-1.5 w-full py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-800/80 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* GitHub & Phone Card */}
          <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                <Github className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Open Source & Code</span>
              <p className="text-sm font-semibold text-zinc-950 dark:text-white mt-1">
                github.com/agarwalshyam0508
              </p>
              <div className="flex items-center gap-2 mt-2 text-xs text-zinc-600 dark:text-zinc-400">
                <Phone className="w-3 h-3 text-zinc-400" />
                <span>{personal.phone}</span>
              </div>
              <div className="flex items-center gap-2 mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                <MapPin className="w-3 h-3 text-zinc-400" />
                <span>{personal.location}</span>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="plausible-event-name=View+GitHub flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-800/80 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                <span>GitHub Repos</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={personal.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="plausible-event-name=Download+Resume inline-flex items-center justify-center gap-1.5 p-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-800/80 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                title="Download Resume PDF"
              >
                <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
