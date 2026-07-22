import { useRef, useState, useEffect } from 'react';
import { useReveal } from '../hook/useReveal';
import { services, projects, why, process } from '../data';

export default function ServicesProjects() {
  const servicesHeadReveal = useReveal();
  const servicesGridReveal = useReveal();
  const projectsHeadReveal = useReveal();
  const projectsGridReveal = useReveal();
  const whyHeadReveal = useReveal();
  const whyGridReveal = useReveal();
  const processHeadReveal = useReveal();
  const processGridReveal = useReveal();

  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrows = () => {
    const el = sliderRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    updateArrows();
    const el = sliderRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    return () => {
      el.removeEventListener('scroll', updateArrows);
      window.removeEventListener('resize', updateArrows);
    };
  }, []);

  const scrollByCard = (dir) => {
    const el = sliderRef.current;
    if (!el) return;
    const card = el.querySelector('[data-project-card]');
    const cardWidth = card ? card.getBoundingClientRect().width + 24 : el.clientWidth / 3;
    el.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
  };

  return (
    <>
      <section id="services" className="py-28 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal" ref={servicesHeadReveal}>
          <span className="eyebrow">SERVICES</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl mt-3 tracking-tight">What I can build for you</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 reveal-stagger" ref={servicesGridReveal}>
          {services.map((s) => (
            <div className="glass card-hover rounded-2xl p-7" key={s.title}>
              <div className="text-2xl mb-4">{s.icon}</div>
              <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="py-28 px-6 md:px-10 bg-[var(--bg-soft)] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal" ref={projectsHeadReveal}>
            <span className="eyebrow">FEATURED PROJECTS</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl mt-3 tracking-tight">Recent work & case studies</h2>
            <p className="text-[var(--text-muted)] mt-4 text-sm">Real WordPress projects I've designed and built for clients — live and in production.</p>
          </div>

          {/* Slider: 3 cards per row on desktop, arrows reveal the rest */}
          <div className="relative reveal" ref={projectsGridReveal}>
            <div
              ref={sliderRef}
              className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {projects.map((p) => (
                <div
                  data-project-card
                  className="glass card-hover rounded-2xl overflow-hidden flex flex-col snap-start flex-shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                  key={p.name}
                >
                  <div className="h-52 sm:h-56 bg-[#0C1220] relative overflow-hidden">
                    <img src={p.img} alt={`${p.name} project cover`} loading="lazy" className="w-full h-full object-cover object-top" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
                    <span className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-wider text-white/90 bg-black/50 backdrop-blur-sm rounded-full px-2.5 py-1">{p.cat}</span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display font-semibold text-lg mb-2">{p.name}</h3>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4 flex-1">{p.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {p.tech.map((t) => (
                        <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-white/10 text-[var(--accent-2)]">{t}</span>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="flex-1 text-center btn-primary text-xs font-semibold py-2.5 rounded-lg">
                        Visit Live Site
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Arrows */}
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollLeft}
              className="hidden sm:flex absolute top-1/2 -translate-y-1/2 -left-5 w-11 h-11 rounded-full glass items-center justify-center text-[var(--text)] transition-all duration-300 hover:border-[var(--accent-2)]/40 hover:-translate-x-0.5 disabled:opacity-0 disabled:pointer-events-none"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 4 6 10l6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => scrollByCard(1)}
              disabled={!canScrollRight}
              className="hidden sm:flex absolute top-1/2 -translate-y-1/2 -right-5 w-11 h-11 rounded-full glass items-center justify-center text-[var(--text)] transition-all duration-300 hover:border-[var(--accent-2)]/40 hover:translate-x-0.5 disabled:opacity-0 disabled:pointer-events-none"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Mobile: small hint arrows below since side arrows are hidden on small screens */}
            <div className="flex sm:hidden justify-center gap-3 mt-5">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => scrollByCard(-1)}
                disabled={!canScrollLeft}
                className="w-10 h-10 rounded-full glass flex items-center justify-center disabled:opacity-30"
              >
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 4 6 10l6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => scrollByCard(1)}
                disabled={!canScrollRight}
                className="w-10 h-10 rounded-full glass flex items-center justify-center disabled:opacity-30"
              >
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="why" className="py-28 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal" ref={whyHeadReveal}>
          <span className="eyebrow">WHY CHOOSE ME</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl mt-3 tracking-tight">Built for clients who expect results</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 reveal-stagger" ref={whyGridReveal}>
          {why.map((w) => (
            <div className="glass card-hover rounded-2xl p-6 text-center" key={w.title}>
              <div className="text-3xl mb-3">{w.icon}</div>
              <h3 className="font-display font-semibold mb-2">{w.title}</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="process" className="py-28 px-6 md:px-10 bg-[var(--bg-soft)] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20 reveal" ref={processHeadReveal}>
            <span className="eyebrow">DEVELOPMENT PROCESS</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl mt-3 tracking-tight">A clear path from idea to launch</h2>
          </div>
          <div className="relative grid sm:grid-cols-2 lg:grid-cols-3 gap-8 reveal-stagger" ref={processGridReveal}>
            {process.map((p) => (
              <div className="glass card-hover rounded-2xl p-7 text-center" key={p.n}>
                <div className="w-14 h-14 mx-auto rounded-2xl glass flex items-center justify-center font-display font-bold text-[var(--accent-2)] mb-4">{p.n}</div>
                <h3 className="font-display font-semibold mb-1.5">{p.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}