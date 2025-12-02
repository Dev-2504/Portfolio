// Orbiting Dots Loader – minimal, modern, brand-blue accent
import React from 'react';
import './Loader.css';

const RippleLoader = () => {
  React.useEffect(() => {
    const el = document.querySelector('.preloader');
    if (!el) return;

    const hide = () => el.classList.add('preloader--hide');

    if (document.readyState === 'complete') {
      const id = setTimeout(hide, 600);
      return () => clearTimeout(id);
    }

    const onLoad = () => setTimeout(hide, 600);
    window.addEventListener('load', onLoad, { once: true });
    const fallback = setTimeout(() => setTimeout(hide, 50), 2200);
    return () => {
      window.removeEventListener('load', onLoad);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <div className="preloader" role="status" aria-live="polite" aria-label="Loading">
      <div className="loader-wrap orbitwrap">
        <div className="orbit" aria-hidden="true">
          <div className="track t1"><span className="dot d1"></span></div>
          <div className="track t2"><span className="dot d2"></span></div>
          <div className="track t3"><span className="dot d3"></span></div>
        </div>
        <p className="loader-caption" aria-hidden="true">Loading</p>
      </div>
    </div>
  );
};

export default RippleLoader;