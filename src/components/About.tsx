import { Cpu, Database, Network } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function About() {
  const { personal } = portfolioData;

  const pillars = [
    {
      icon: Cpu,
      title: "Agentic Systems & Orchestration",
      description:
        "Building autonomous, multi-step agent workflows via LangGraph and LangChain with dynamic tool invocation, structured state machines, and fail-safe human-in-the-loop boundaries."
    },
    {
      icon: Database,
      title: "Grounding & High-Precision RAG",
      description:
        "Designing hybrid retrieval architectures over complex enterprise PDFs and SQL databases using custom FAISS indexing, metadata chunking, and strict citation verification."
    },
    {
      icon: Network,
      title: "Evaluation & Production Observability",
      description:
        "Benchmarking LLM behavior, response latency, and hallucination rates via LangSmith to optimize prompts, fine-tuning datasets, and retrieval precision systematically."
    }
  ];

  return (
    <section id="about" className="py-20 border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            About Me
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Engineering reliable intelligence into enterprise systems
          </h2>
        </div>

        {/* Narrative Summary - under 120 words */}
        <div className="mt-6 text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
          <p>{personal.summary}</p>
        </div>

        {/* 3 Core Engineering Pillars */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
