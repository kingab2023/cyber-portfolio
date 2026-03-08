import { architectureFlow } from "../data/profile";

export default function Architecture() {
  return (
    <section id="architecture" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="mb-10 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-violet-300">
          System Design
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
          Security Operations Architecture
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
          End-to-end incident response flow from alert generation through analyst notification
        </p>
      </div>

      {/* Flow diagram */}
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center gap-0">
          {architectureFlow.map((node, i) => (
            <div key={node.step} className="flex flex-col items-center">
              <div className="group relative">
                <div
                  className={`relative z-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/80 px-8 py-5 shadow-lg transition duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:shadow-xl`}
                >
                  <div
                    className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${node.color} text-xl shadow-lg`}
                  >
                    {node.icon}
                  </div>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Step {i + 1}
                    </div>
                    <div className="text-lg font-semibold text-white">{node.step}</div>
                  </div>
                </div>
              </div>

              {/* Connector */}
              {i < architectureFlow.length - 1 && (
                <div className="flex flex-col items-center py-1">
                  <div className="h-6 w-px bg-gradient-to-b from-white/20 to-white/5" />
                  <div className="flex h-6 w-6 items-center justify-center">
                    <svg className="h-4 w-4 text-sky-400/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                  <div className="h-6 w-px bg-gradient-to-b from-white/5 to-white/20" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Side annotations */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Detection", desc: "Multi-source alert correlation", color: "text-red-300 border-red-400/20 bg-red-400/5" },
            { label: "Processing", desc: "Automated enrichment & routing", color: "text-emerald-300 border-emerald-400/20 bg-emerald-400/5" },
            { label: "Response", desc: "Analyst handoff & tracking", color: "text-violet-300 border-violet-400/20 bg-violet-400/5" },
          ].map((item) => (
            <div key={item.label} className={`rounded-2xl border p-4 ${item.color}`}>
              <div className="text-sm font-semibold">{item.label}</div>
              <div className="mt-1 text-xs text-slate-300">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
