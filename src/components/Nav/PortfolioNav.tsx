'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import css from './PortfolioNav.module.css';

type NavKey = 'projects' | 'about' | 'contact';
type NavItem = { label: string; href: string; key: NavKey };

const items: NavItem[] = [
  { label: 'Proyectos', href: '#projects', key: 'projects' },
  { label: 'Sobre mí', href: '#about', key: 'about' },
  { label: 'Contacto', href: '#contact', key: 'contact' },
];

// ✅ tu número (MX). wa.me usa país + número, sin +
const WHATSAPP_NUMBER = '5217292324754';

function waLink(phone: string, text?: string) {
  const clean = phone.replace(/[^\d]/g, '');
  const msg = encodeURIComponent(text ?? 'Hola, vi tu portafolio. ¿Podemos platicar?');
  return `https://wa.me/${clean}?text=${msg}`;
}

export default function PortfolioNav() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [isTop, setIsTop] = useState(true);
  const [active, setActive] = useState<NavKey>('projects');

  const lastY = useRef(0);
  const ticking = useRef(false);

  // ✅ scroll behavior
  useEffect(() => {
    if (typeof window === 'undefined') return;

    lastY.current = window.scrollY || 0;

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        const delta = y - lastY.current;

        const THRESH = 10;
        const GLASS_AT = 8;

        setIsTop(y < GLASS_AT);

        if (y < 20) {
          setCompact(false);
          setOpen(false);
        } else if (delta > THRESH) {
          setCompact(true);
          setOpen(false);
        } else if (delta < -THRESH) {
          setCompact(false);
          setOpen(false);
        }

        lastY.current = y;
        ticking.current = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ✅ active section observer
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ids: NavKey[] = ['projects', 'about', 'contact'];

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        const id = visible?.target?.id as NavKey | undefined;
        if (id && ids.includes(id)) setActive(id);
      },
      { threshold: [0.2, 0.35, 0.55] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  // ✅ lock scroll cuando abre menú móvil
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const headerClass = [
    css.navWrap,
    isTop ? css.isTop : css.hasGlass,
    compact ? css.isCompact : '',
    open ? css.isOpen : '',
  ].join(' ');

  return (
    <header className={headerClass}>
      <div className={css.navInner}>
        {/* Left */}
        <div className={css.leftZone}>
          <Link href="#top" className={css.brand} onClick={() => setOpen(false)}>
            <span className={css.brandDot} aria-hidden="true" />
            <span className={css.brandText}>María Sandoval</span>
          </Link>
        </div>

        {/* Center (desktop pill) */}
        <nav className={css.pillNav} aria-label="Navegación principal">
          <div className={css.pillCore}>
            <button
              type="button"
              className={css.pillToggle}
              data-show={compact ? '1' : '0'}
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              Menu
            </button>

            <div className={css.pillLinks} data-open={open ? '1' : '0'}>
              {items.map((it) => (
                <a
                  key={it.key}
                  href={it.href}
                  className={css.pillLink}
                  data-active={active === it.key ? '1' : '0'}
                  onClick={() => setOpen(false)}
                >
                  {it.label}
                </a>
              ))}
              <span className={css.activeLine} aria-hidden="true" />
            </div>
          </div>
        </nav>

        {/* Right */}
        <div className={css.rightZone}>
          {/* Mobile menu button */}
          <button
            className={css.menuFab}
            type="button"
            data-open={open ? '1' : '0'}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={css.menuFabText} aria-hidden={open}>
              Menu
            </span>
            <span className={css.menuFabIcon} aria-hidden={!open}>
              ×
            </span>
          </button>

          {/* Desktop WhatsApp */}
          <a
            className={css.ctaPill}
            href={waLink(WHATSAPP_NUMBER)}
            target="_blank"
            rel="noreferrer"
            aria-label="Contactar por WhatsApp"
          >
            <span className={css.ctaPillText}>WhatsApp</span>
            <span className={css.ctaPillIcon} aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        className={`${css.mobilePanel} ${open ? css.mobilePanelOpen : ''}`}
        data-open={open ? '1' : '0'}
      >
        <nav className={css.mobileLinks} aria-label="Navegación móvil">
          {items.map((it) => (
            <a
              key={it.key}
              href={it.href}
              className={css.mobileLink}
              data-active={active === it.key ? '1' : '0'}
              onClick={() => setOpen(false)}
            >
              {it.label}
            </a>
          ))}

          <a
            className={css.mobileCtaPill}
            href={waLink(WHATSAPP_NUMBER)}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>

      {/* ✅ overlay suave (sin “sombra negra” agresiva) */}
      {open ? (
        <button className={css.overlay} aria-label="Cerrar menú" onClick={() => setOpen(false)} />
      ) : null}
    </header>
  );
}
