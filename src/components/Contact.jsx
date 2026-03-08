import { profile, idealRoles } from "../data/profile";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-black">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-emerald-300">
              Interview Ready
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
              A portfolio designed to open strong conversations with top companies
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
              This portfolio emphasizes technical ownership, business impact, communication
              strength, and the ability to build systems that improve how security teams operate.
            </p>

            {/* Contact links */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:-translate-y-0.5 hover:border-sky-400/30 hover:bg-white/10"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/20 text-sm">
                  ✉️
                </span>
                {profile.email}
              </a>
              <a
                href={`https://${profile.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:-translate-y-0.5 hover:border-sky-400/30 hover:bg-white/10"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-sm">
                  💼
                </span>
                LinkedIn
              </a>
              <a
                href={`https://${profile.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:-translate-y-0.5 hover:border-sky-400/30 hover:bg-white/10"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/20 text-sm">
                  🔗
                </span>
                GitHub
              </a>
            </div>
          </div>

          {/* Ideal roles card */}
          <div className="rounded-[28px] border border-emerald-400/20 bg-emerald-400/10 p-6">
            <div className="text-lg font-semibold text-white">Ideal role fit</div>
            <ul className="mt-4 space-y-3">
              {idealRoles.map((role) => (
                <li
                  key={role}
                  className="flex items-center gap-3 text-sm leading-7 text-slate-100"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/20 text-xs text-emerald-300">
                    ✓
                  </span>
                  {role}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href={`mailto:${profile.email}`} className="text-sm text-slate-400 transition hover:text-white">
                Email
              </a>
              <a href={`https://${profile.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 transition hover:text-white">
                LinkedIn
              </a>
              <a href={`https://${profile.github}`} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 transition hover:text-white">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
