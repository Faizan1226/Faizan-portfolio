import { useEffect, useRef, useState } from 'react';
import heroImage from '../assets/hero-image.png';

const stats = [
  { target: 20, suffix: '+', label: 'Projects Delivered' },
  { target: 98, suffix: '%', label: 'Client Satisfaction' },
  { target: 3, suffix: '+', label: 'Years Experience' },
];
const techs = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'WordPress', 'Elementor', 'WooCommerce', 'PHP', 'Git & GitHub'];

function Counter({ target, suffix, label }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !done.current) {
          done.current = true;
          let cur = 0;
          const step = Math.max(1, target / 40);
          const t = setInterval(() => {
            cur += step;
            if (cur >= target) { cur = target; clearInterval(t); }
            setValue(Math.floor(cur));
          }, 30);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <div ref={ref}>
      <div className="font-display font-bold text-xl sm:text-2xl">{value}{suffix}</div>
      <div className="text-[11px] sm:text-xs text-[var(--text-dim)] mt-1">{label}</div>
    </div>
  );
}

/* Hero portrait — the user's own image, framed in glass with glow + floating badges */
function HeroPortrait() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-blue-600/25 via-indigo-600/15 to-transparent blur-3xl" />

      <div className="relative glass rounded-[2rem] p-2.5 sm:p-3">
        <div className="rounded-[1.6rem] overflow-hidden bg-[#0A0E1A]">
          <img
            src={heroImage}
            alt="Faizan - Web Developer coding at his desk"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>

      <div className="glass absolute -top-4 -left-3 sm:-left-5 rounded-2xl px-4 py-2.5 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
        <span className="text-xs font-mono text-[var(--text-dim)]">Available now</span>
      </div>

      <div className="glass absolute -bottom-5 -right-3 sm:-right-5 rounded-2xl px-4 py-3 flex items-center gap-2.5">
        <span className="text-lg">⚡</span>
        <div>
          <div className="text-xs font-semibold">3+ yrs</div>
          <div className="text-[10px] text-[var(--text-dim)]">Building on the web</div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <>
      <section id="home" className="relative min-h-screen flex items-center pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 gridlines" />
        <div className="hero-blob w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] bg-blue-600 -top-20 -left-20" style={{ animation: 'float1 12s ease-in-out infinite' }} />
        <div className="hero-blob w-[220px] h-[220px] sm:w-[380px] sm:h-[380px] bg-indigo-600 top-1/3 right-0" style={{ animation: 'float2 14s ease-in-out infinite' }} />
        <div className="hero-blob w-[180px] h-[180px] sm:w-[280px] sm:h-[280px] bg-sky-500 bottom-0 left-1/3" style={{ animation: 'float3 10s ease-in-out infinite' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 md:px-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 sm:gap-12 lg:gap-16 items-center">
          <div>
            <div className="flex items-center gap-2 mb-5 sm:mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="eyebrow text-[10px] sm:text-[12.5px] leading-snug">AVAILABLE FOR FREELANCE PROJECTS — USA · UK · CANADA · AUSTRALIA</span>
            </div>
            <h1 className="font-display font-extrabold text-[2rem] leading-[1.12] sm:text-[2.5rem] sm:leading-[1.08] md:text-5xl lg:text-[3.4rem] tracking-tight mb-5 sm:mb-6">
              I Build Fast, Modern &amp;<br className="hidden sm:block" /> <span className="text-gradient">Scalable Websites</span>
            </h1>
            <p className="text-[var(--text-muted)] text-base sm:text-lg max-w-xl mb-7 sm:mb-9 leading-relaxed">
              Helping businesses grow with modern frontend interfaces and complete WordPress solutions — built with React, Tailwind CSS, Elementor and WooCommerce.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4 mb-10 sm:mb-12">
              <a href="#contact" className="btn-primary px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-semibold text-sm">Hire Me</a>
              <a href="#projects" className="btn-outline px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-semibold text-sm">View Projects</a>
            </div>
            <div className="grid grid-cols-3 max-w-md gap-4 sm:gap-6 border-t border-white/5 pt-6 sm:pt-8">
              {stats.map((s) => <Counter key={s.label} {...s} />)}
            </div>
          </div>

          <div className="mt-4 lg:mt-0">
            <HeroPortrait />
          </div>
        </div>

        <a href="#about" aria-label="Scroll to about section" className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[var(--text-dim)] text-xs font-mono z-10">
          scroll
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
            <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="8" cy="7" r="1.6" fill="currentColor" className="animate-bounce" />
          </svg>
        </a>
      </section>

      <section className="py-6 sm:py-8 border-y border-white/5 overflow-hidden bg-[var(--bg-soft)]">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="flex items-center gap-10 sm:gap-16 pr-10 sm:pr-16" key={copy} aria-hidden={copy === 1}>
              {techs.map((t) => <span key={t} className="font-mono text-xs sm:text-sm text-[var(--text-dim)]">{t}</span>)}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}