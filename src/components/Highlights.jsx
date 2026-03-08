import { highlights } from "../data/profile";

export default function Highlights() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="mb-10">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-300">
          Professional Summary
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
          Built for high-impact security teams
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {highlights.map((item, i) => (
          <div
            key={item.title}
            className="group rounded-[28px] border border-white/10 bg-white/[0.04] p-6 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-sky-400/20 hover:shadow-xl hover:shadow-sky-950/20"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-emerald-500/20 text-2xl">
              {item.icon}
            </div>
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
            <ul className="mt-5 space-y-3">
              {item.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-200"
                >
                  <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-emerald-400" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
