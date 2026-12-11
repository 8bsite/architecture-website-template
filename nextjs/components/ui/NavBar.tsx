'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#buildings', label: 'Buildings' },
  { href: '#scan', label: 'Method' },
  { href: '#register', label: 'Register' },
  { href: '#studio', label: 'Studio' }
];

/** navigation: top bar: wordmark, four section links, Bring us a plot button; phone menu overlay */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const changed = useRef(false);
  const refocus = useRef(true);

  const set = (next: boolean, focus = true) => {
    changed.current = true;
    refocus.current = focus;
    setOpen(next);
  };

  // Menu open: lock page scroll, stop the smooth wheel and focus the close button. Closed: undo, focus the toggle.
  useEffect(() => {
    if (!changed.current) return;
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else { window.motionKit?.wheel?.start(); if (refocus.current) toggle.current?.focus(); }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') set(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Hide the bar when scrolling down, show it when scrolling up.
  useEffect(() => {
    let last = window.scrollY, ticking = false, frame = 0;
    const update = () => {
      ticking = false;
      const y = window.scrollY, delta = y - last;
      if (Math.abs(delta) < 4) return;
      if (delta > 0 && y > 140 && !header.current?.contains(document.activeElement)) setHidden(true);
      else if (delta < 0) setHidden(false);
      last = y;
    };
    const onScroll = () => { if (!ticking) { ticking = true; frame = requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <header id="navigation" data-8b-section="navigation" data-hidden={hidden ? '' : undefined} ref={header} onFocus={() => setHidden(false)}>
      <a className="nav__brand" href="#opening"><span className="nav__mark" aria-hidden="true"><span /><span /><span /></span>Midblock</a>
      {" "}
      <nav aria-label="Main">
        <ul className="nav__links" data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      {" "}
      <a className="m-btn nav__cta" href="#contact">
        <span className="m-btn__label">Bring us a plot</span>
      </a>
      {" "}
      <button className="m-icon-btn nav__toggle" type="button" aria-label="Open menu" aria-expanded={open} aria-controls="nav-menu" ref={toggle} onClick={() => set(true)}>
        <span className="m-icon-btn__bar" />
        <span className="m-icon-btn__bar" />
      </button>
      {" "}
      <div className="nav__menu" id="nav-menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) set(false, false); }}>
        <button className="m-icon-btn nav__close" type="button" aria-label="Close menu" ref={closeButton} onClick={() => set(false)}>
          <span className="m-icon-btn__bar" />
          <span className="m-icon-btn__bar" />
        </button>
        {" "}
        <div className="nav__menu-stripe" aria-hidden="true" />
        <ul className="nav__menu-links" data-8b-items=":scope > li">
          {LINKS.map(link => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact">Bring us a plot</a>
          </li>
        </ul>
      </div>
    </header>
  );
}
