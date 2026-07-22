import { useEffect, useState } from 'react';
import faizanImg from '../assets/Faizan.png';

export default function Loader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.classList.add('loader-active');
    let raf;
    const duration = 1800;
    const start = performance.now();
    const tick = (now) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setLoading(false);
          document.body.classList.remove('loader-active');
        }, 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div id="loader" className={loading ? '' : 'hide'} aria-hidden="true">
      <div className="loader-avatar-wrap loader-fade-1">
        <svg className="loader-ring-svg" viewBox="0 0 120 120">
          <circle className="loader-ring-bg" cx="60" cy="60" r={radius} />
          <circle
            className="loader-ring-fg"
            cx="60"
            cy="60"
            r={radius}
            style={{ strokeDasharray: circumference, strokeDashoffset: offset }}
          />
        </svg>
        <div className="loader-avatar-img-wrap">
          <img src={faizanImg} alt="Faizan" className="loader-avatar-img" />
        </div>
        <div className="loader-pct-center">{Math.floor(progress)}%</div>
      </div>

      <div className="loader-logo loader-fade-2">
        <span className="loader-logo-bracket">&lt;</span>
        <span className="loader-logo-name">Faizan</span>
        <span className="loader-logo-bracket">/&gt;</span>
      </div>
    </div>
  );
}