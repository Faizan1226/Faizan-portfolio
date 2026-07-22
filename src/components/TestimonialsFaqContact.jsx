import { useState } from 'react';
import { useReveal } from '../hook/useReveal';
import { testimonials, faqs } from '../data';

function FaqItem({ item, defaultOpen }) {
  return (
    <details className="faq-item glass rounded-2xl px-6 py-1" open={defaultOpen}>
      <summary className="flex items-center justify-between py-4 font-medium text-sm">
        <span>{item.q}</span>
        <span className="chev text-[var(--text-dim)] text-xl leading-none transition-transform">+</span>
      </summary>
      <div className="faq-body text-sm text-[var(--text-muted)] leading-relaxed pb-5 pr-6">{item.a}</div>
    </details>
  );
}

export default function TestimonialsFaqContact() {
  const testiHeadReveal = useReveal();
  const testiGridReveal = useReveal();
  const faqHeadReveal = useReveal();
  const faqListReveal = useReveal();
  const contactTextReveal = useReveal();
  const contactFormReveal = useReveal();

  const [form, setForm] = useState({ name: '', email: '', budget: 'Under $1,000', budgetOther: '', details: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const next = {};
    if (!form.name.trim()) next.name = true;
    if (!emailRe.test(form.email.trim())) next.email = true;
    if (!form.details.trim()) next.details = true;
    setErrors(next);

    if (Object.keys(next).length === 0) {
      setSubmitted(true);
      setForm({ name: '', email: '', budget: 'Under $1,000', budgetOther: '', details: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <>
      <section id="testimonials" className="py-28 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-6 reveal" ref={testiHeadReveal}>
          <span className="eyebrow">TESTIMONIALS</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl mt-3 tracking-tight">What clients say</h2>
        </div>
        <p className="text-center text-xs text-[var(--text-dim)] max-w-lg mx-auto mb-14">
          Note: the testimonials below are sample placeholders illustrating the intended format — they will be replaced with real client reviews as they come in.
        </p>
        <div className="grid md:grid-cols-3 gap-6 reveal-stagger" ref={testiGridReveal}>
          {testimonials.map((t) => (
            <div className="glass card-hover rounded-2xl p-7" key={t.name}>
              <div className="text-[var(--accent-2)] mb-4 text-lg">★★★★★</div>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500/40 to-indigo-500/20 flex items-center justify-center font-display font-semibold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-[var(--text-dim)]">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="py-28 px-6 md:px-10 bg-[var(--bg-soft)] border-y border-white/5">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14 reveal" ref={faqHeadReveal}>
            <span className="eyebrow">FAQ</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl mt-3 tracking-tight">Common questions</h2>
          </div>
          <div className="space-y-3 reveal" ref={faqListReveal}>
            {faqs.map((f, i) => <FaqItem key={f.q} item={f} defaultOpen={i === 0} />)}
          </div>
        </div>
      </section>

      <section id="contact" className="py-28 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div className="reveal" ref={contactTextReveal}>
            <span className="eyebrow">CONTACT</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl mt-3 mb-6 tracking-tight">Let's build something great together</h2>
            <p className="text-[var(--text-muted)] leading-relaxed mb-9 max-w-md">
              Tell me a bit about your project and I'll get back to you within 24 hours with next steps and a rough estimate.
            </p>
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl glass flex items-center justify-center text-[var(--accent-2)]">✉</div>
                <div><div className="text-xs text-[var(--text-dim)]">Email</div><div className="text-sm">hello@faizan.dev</div></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl glass flex items-center justify-center text-[var(--accent-2)]">🌍</div>
                <div><div className="text-xs text-[var(--text-dim)]">Working hours</div><div className="text-sm">Mon–Sat · Overlaps with US/UK/AU timezones</div></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl glass flex items-center justify-center text-[var(--accent-2)]">⚡</div>
                <div><div className="text-xs text-[var(--text-dim)]">Response time</div><div className="text-sm">Usually within 24 hours</div></div>
              </div>
            </div>
          </div>

          <form className="glass rounded-3xl p-7 md:p-9 reveal" ref={contactFormReveal} onSubmit={handleSubmit} noValidate>
            <div className="grid sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label htmlFor="name" className="text-xs text-[var(--text-dim)] mb-2 block">Name</label>
                <input id="name" type="text" value={form.name} onChange={update('name')} className="field w-full rounded-xl px-4 py-3 text-sm" placeholder="John Smith" />
                {errors.name && <p className="text-xs text-red-400 mt-1">Please enter your name.</p>}
              </div>
              <div>
                <label htmlFor="email" className="text-xs text-[var(--text-dim)] mb-2 block">Email</label>
                <input id="email" type="email" value={form.email} onChange={update('email')} className="field w-full rounded-xl px-4 py-3 text-sm" placeholder="john@company.com" />
                {errors.email && <p className="text-xs text-red-400 mt-1">Please enter a valid email.</p>}
              </div>
            </div>
            <div className="mb-5">
              <label htmlFor="budget" className="text-xs text-[var(--text-dim)] mb-2 block">Budget</label>
              <div className="relative">
                <select id="budget" value={form.budget} onChange={update('budget')} className="field w-full rounded-xl px-4 py-3 text-sm appearance-none pr-10 cursor-pointer">
                  <option value="Under $1,000">Under $1,000</option>
                  <option value="$1,000 – $5,000">$1,000 – $5,000</option>
                  <option value="$5,000 – $10,000">$5,000 – $10,000</option>
                  <option value="$10,000+">$10,000+</option>
                  <option value="Other">Other (type your own)</option>
                </select>
                <svg className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-dim)]" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 4l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              {form.budget === 'Other' && (
                <input type="text" autoFocus placeholder="Enter your budget" value={form.budgetOther} onChange={update('budgetOther')} className="field w-full rounded-xl px-4 py-3 text-sm mt-3" />
              )}
            </div>
            <div className="mb-6">
              <label htmlFor="details" className="text-xs text-[var(--text-dim)] mb-2 block">Project Details</label>
              <textarea id="details" rows="4" value={form.details} onChange={update('details')} className="field w-full rounded-xl px-4 py-3 text-sm resize-none" placeholder="Tell me about your project, goals, and timeline..." />
              {errors.details && <p className="text-xs text-red-400 mt-1">Please share a few details about your project.</p>}
            </div>
            <button type="submit" className="btn-primary w-full py-3.5 rounded-xl font-semibold text-sm">Send Message</button>
            {submitted && <p className="text-emerald-400 text-sm text-center mt-4">Thanks — your message has been noted. I'll reply within 24 hours.</p>}
          </form>
        </div>
      </section>

      <footer className="border-t border-white/5 px-6 md:px-10 py-14">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <a href="#home" className="font-display font-bold text-lg">
              <span className="text-gradient">Faizan</span><span className="font-mono text-[13px] text-[var(--accent-2)]">.dev</span>
            </a>
            <p className="text-xs text-[var(--text-dim)] mt-2 max-w-xs">Web Developer building fast, modern WordPress websites and frontend experiences.</p>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/" aria-label="GitHub" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-[var(--accent-2)] hover:border-[var(--accent)]/40 transition">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.68 1.25 3.33.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.25 5.68.41.36.78 1.07.78 2.15 0 1.56-.01 2.81-.01 3.19 0 .31.21.67.8.56A10.52 10.52 0 0 0 23.5 12c0-6.35-5.15-11.5-11.5-11.5Z" /></svg>
            </a>
            <a href="https://linkedin.com/" aria-label="LinkedIn" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-[var(--accent-2)] hover:border-[var(--accent)]/40 transition">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45Z" /></svg>
            </a>
            <a href="mailto:hello@faizan.dev" aria-label="Email" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-[var(--accent-2)] hover:border-[var(--accent)]/40 transition">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M2 4.5h16v11H2v-11Zm0 0 8 6 8-6" /></svg>
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/5 mt-10 pt-6 text-center text-xs text-[var(--text-dim)]">
          © {new Date().getFullYear()} Faizan. All rights reserved.
        </div>
      </footer>
    </>
  );
}
