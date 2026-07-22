import { useReveal } from '../hook/useReveal';

const checks = [
  'Complete WordPress development',
  'Clean, maintainable codebase',
  'SEO & performance focused',
  'Clear async communication',
];

const skillGroups = [
  {
    title: 'Frontend Development',
    icon: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M2 10h16M10 2v16" strokeLinecap="round" /></svg>,
    items: ['HTML5 & CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS'],
    badge: null,
  },
  {
    title: 'WordPress',
    icon: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="10" cy="10" r="7.5" /><path d="M2.5 10h15M10 2.5c2.5 2 2.5 13 0 15M10 2.5c-2.5 2-2.5 13 0 15" /></svg>,
    items: ['Custom Theme Setup', 'Elementor Page Builder', 'WooCommerce Stores', 'Plugin Customization'],
    badge: '· Complete',
  },
  {
    title: 'Tools',
    icon: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M13 3 4 12l-1 5 5-1 9-9-4-4Z" /></svg>,
    items: ['Git & GitHub', 'VS Code', 'Figma', 'Vite / Hosting'],
    badge: null,
  },
];

export default function AboutSkills() {
  const aboutImgReveal = useReveal();
  const aboutTextReveal = useReveal();
  const skillsHeadReveal = useReveal();
  const skillsGridReveal = useReveal();

  return (
    <>
      {/* overflow-hidden here contains the decorative blur glow so it can't
          push the page width out and break layout on small screens */}
      <section id="about" className="py-16 sm:py-20 lg:py-28 px-5 sm:px-6 md:px-10 max-w-7xl mx-auto overflow-hidden">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 sm:gap-12 lg:gap-16 items-center">
          <div className="reveal" ref={aboutImgReveal}>
            <div className="relative w-full max-w-xs sm:max-w-sm mx-auto lg:mx-0">
              <div className="absolute -inset-3 sm:-inset-4 rounded-[2rem] bg-gradient-to-br from-blue-600/25 to-indigo-600/10 blur-2xl" />
              <div className="relative glass rounded-[2rem] p-2">
                <div className="rounded-[1.6rem] aspect-[4/5] bg-gradient-to-br from-[#101828] to-[#0A0E1A] flex items-center justify-center overflow-hidden">
                  <img src="/src/assets/Faizan.png" alt="Faizan - Web Developer" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="glass absolute -bottom-5 -right-3 sm:-bottom-6 sm:-right-6 rounded-2xl px-4 sm:px-5 py-3 sm:py-4">
                <div className="font-display font-bold text-lg sm:text-xl">3+ yrs</div>
                <div className="text-xs text-[var(--text-dim)]">Building on the web</div>
              </div>
            </div>
          </div>

          <div className="reveal" ref={aboutTextReveal}>
            <span className="eyebrow">ABOUT ME</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl mt-3 mb-5 sm:mb-6 tracking-tight">
              A developer who cares about outcomes, not just code
            </h2>
            <p className="text-[var(--text-muted)] leading-relaxed mb-4 text-[15px] sm:text-base">
              I'm Faizan, a Web Developer with 3+ years of experience specializing in WordPress development — from custom Elementor design to full WooCommerce online stores. Alongside WordPress, I build clean, responsive frontend interfaces using HTML, CSS, JavaScript, React and Tailwind CSS.
            </p>
            <p className="text-[var(--text-muted)] leading-relaxed mb-7 sm:mb-8 text-[15px] sm:text-base">
              I focus on doing a smaller set of things extremely well rather than spreading thin — reliable WordPress builds and polished frontend work. Every project is guided by the same principles: clean code, thoughtful UX, strong performance, and clear communication — the reason clients across the USA, UK, Canada, and Australia keep coming back.
            </p>

            {/* checklist items: background + hover added */}
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              {checks.map((c) => (
                <div
                  className="group flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 transition-all duration-300 hover:bg-white/[0.06] hover:border-[var(--accent-2)]/30 hover:-translate-y-0.5"
                  key={c}
                >
                  <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[var(--accent-2)]/15 text-[var(--accent-2)] flex items-center justify-center text-xs transition-colors duration-300 group-hover:bg-[var(--accent-2)]/25">
                    ✓
                  </span>
                  <span className="text-sm text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--text)]">
                    {c}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-16 sm:py-20 lg:py-28 px-5 sm:px-6 md:px-10 bg-[var(--bg-soft)] border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 reveal" ref={skillsHeadReveal}>
            <span className="eyebrow">SKILLS & TOOLS</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl mt-3 tracking-tight">
              A stack built for speed and scale
            </h2>
          </div>

          {/* skill cards: fixed overflow, added consistent hover/lift, better spacing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 reveal-stagger" ref={skillsGridReveal}>
            {skillGroups.map((g) => (
              <div
                className="group relative glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-2)]/40 hover:shadow-[0_8px_30px_-8px_rgba(59,130,246,0.35)]"
                key={g.title}
              >
                <div className="w-11 h-11 rounded-xl bg-blue-500/10 icon-glow flex items-center justify-center mb-4 text-[var(--accent-2)] transition-transform duration-300 group-hover:scale-110">
                  {g.icon}
                </div>
                <h3 className="font-display font-semibold mb-3 flex flex-wrap items-center gap-x-1.5">
                  {g.title}
                  {g.badge && (
                    <span className="text-[var(--accent-2)] text-xs font-mono">{g.badge}</span>
                  )}
                </h3>
                <ul className="text-sm text-[var(--text-muted)] space-y-1.5">
                  {g.items.map((i) => (
                    <li key={i} className="transition-colors duration-300 group-hover:text-[var(--text-dim)]">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}