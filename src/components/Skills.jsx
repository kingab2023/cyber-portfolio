import { useState, useEffect, useRef } from "react";
import { skills, principles } from "../data/profile";

function SkillBar({ name, level }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="group">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm text-slate-200">{name}</span>
        <span className="text-xs text-slate-400">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="skill-bar-fill h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500"
          style={{ width: visible ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        {/* Philosophy */}
        <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-violet-300">
            Operating Style
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-white">
            How I approach security engineering
          </h2>
          <div className="mt-6 space-y-4">
            {principles.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 transition hover:border-violet-400/20"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-sm font-semibold text-white">{item.title}</span>
                </div>
                <div className="mt-2 text-sm leading-7 text-slate-300">{item.text}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills with animated bars */}
        <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-300">
            Technical Stack
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-white">
            Platforms, tools, and capabilities
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
            My background spans hands-on security monitoring, detection logic, workflow automation,
            platform integrations, analyst enablement, and stakeholder-ready reporting.
          </p>

          <div className="mt-6 space-y-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {category}
                </h4>
                <div className="space-y-3">
                  {items.map((skill) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
