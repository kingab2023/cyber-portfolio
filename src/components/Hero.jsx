import { profile, stats } from "../data/profile";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden border-b border-white/10">
      {/* Animated background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.18),transparent_26%),radial-gradient(circle_at_top_right,rgba(56,189,248,0.18),transparent_24%),radial-gradient(circle_at_bottom,rgba(168,85,247,0.12),transparent_28%)]" />
      <div className="cyber-grid animate-grid-move absolute inset-0" />

      {/* Floating orbs */}
      <div className="animate-float absolute top-20 left-10 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="animate-float absolute right-20 bottom-20 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" style={{ animationDelay: "2s" }} />
      <div className="animate-float absolute top-1/2 left-1/2 h-32 w-32 rounded-full bg-violet-500/10 blur-3xl" style={{ animationDelay: "4s" }} />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-24 pb-16 lg:px-10">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="animate-fade-in-up">
            <div className="mb-4 inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm text-emerald-300">
              <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Cybersecurity Engineering Portfolio
            </div>

            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {profile.name}
              <span className="mt-3 block bg-gradient-to-r from-sky-400 via-emerald-300 to-violet-400 bg-clip-text text-2xl font-medium text-transparent sm:text-3xl md:text-4xl">
                {profile.tagline}
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group relative rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sky-500/30"
              >
                View Featured Projects
                <span className="ml-2 inline-block transition group-hover:translate-x-1">→</span>
              </a>
              <a
                href={profile.resumeUrl}
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Stats card */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-sky-950/30 backdrop-blur-xl">
              <div className="rounded-[24px] border border-white/10 bg-slate-900/80 p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <div className="text-sm text-slate-400">Portfolio Snapshot</div>
                    <div className="text-xl font-semibold text-white">Security Impact Overview</div>
                  </div>
                  <div className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                    <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Active Builder
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {stats.map((item, i) => (
                    <div
                      key={item.label}
                      className="animate-count-up rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-sky-400/30 hover:bg-white/10"
                      style={{ animationDelay: `${0.5 + i * 0.15}s`, opacity: 0 }}
                    >
                      <div className="text-2xl font-semibold text-white">{item.value}</div>
                      <div className="mt-1 text-sm text-slate-400">{item.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl border border-sky-400/20 bg-sky-400/10 p-4">
                  <div className="text-sm font-medium text-sky-300">What I bring</div>
                  <p className="mt-2 text-sm leading-6 text-slate-200">
                    A rare mix of hands-on security engineering, process maturity, stakeholder
                    communication, and practical automation that helps teams scale without losing
                    control or visibility.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <div className="h-2 w-1 rounded-full bg-white/40" />
        </div>
      </div>
    </section>
  );
}
