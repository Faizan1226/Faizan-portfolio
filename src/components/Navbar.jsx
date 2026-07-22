import { useEffect, useState } from 'react';
const links = ['About', 'Skills', 'Services', 'Projects', 'Process', 'Testimonials', 'FAQ'];
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(document.documentElement.scrollTop > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (menuOpen) {
      const scrollY = window.scrollY;
      document.body.dataset.scrollY = String(scrollY);
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
      document.body.classList.add('menu-open');
    } else {
      const savedY = parseInt(document.body.dataset.scrollY || '0', 10);
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      document.body.classList.remove('menu-open');
      delete document.body.dataset.scrollY;
      window.scrollTo(0, savedY);
    }
  }, [menuOpen]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Closes the mobile menu first (unlocking body scroll), then scrolls
  // to the target section once the slide-out transition has finished.
  const handleMobileNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.location.hash = `#${id}`;
      }
    }, 320);
  };

  return (
    <header id="navbar" className={scrolled ? 'scrolled' : ''}>
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <a href="#home" className="font-display font-bold text-lg tracking-tight flex items-center gap-2">
          <span className="text-gradient">Faizan</span>
          <span className="font-mono text-[13px] text-[var(--accent-2)]">.dev</span>
        </a>
        <ul className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} className="nav-link">{l}</a></li>
          ))}
        </ul>
        <a href="#contact" className="hidden md:inline-flex btn-primary text-sm font-medium px-5 py-2.5 rounded-full">
          Hire Me
        </a>
        <button
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="md:hidden text-[var(--text)] p-2"
          onClick={() => setMenuOpen(true)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
          </svg>
        </button>
      </nav>
      <div
        className={`md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMenuOpen(false)}
      />
      <aside className={`md:hidden fixed top-0 right-0 h-full w-[78%] max-w-xs z-50 transition-transform duration-300 ease-out ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="glass h-full flex flex-col px-6 pt-6 pb-8 border-l border-white/10">
          <div className="flex items-center justify-between mb-8">
            <a href="#home" className="font-display font-bold text-lg tracking-tight">
              <span className="text-gradient">Faizan</span>
              <span className="font-mono text-[13px] text-[var(--accent-2)]">.dev</span>
            </a>
            <button aria-label="Close menu" className="text-[var(--text)] p-2 -mr-2" onClick={() => setMenuOpen(false)}>
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 4l14 14M18 4L4 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <ul className="flex flex-col divide-y divide-white/5">
            {links.map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="block py-3.5 text-[var(--text-muted)]"
                  onClick={(e) => handleMobileNavClick(e, l.toLowerCase())}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="btn-primary text-center text-sm font-semibold px-5 py-3 rounded-full mt-6"
            onClick={(e) => handleMobileNavClick(e, 'contact')}
          >
            Hire Me
          </a>
        </div>
      </aside>
    </header>
  );
}