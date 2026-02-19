'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import s from './ProjectsShowcase.module.css';

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: readonly string[];
  image: string;
  href: string;
};

type Props = {
  projects: readonly Project[];
  stickyTop?: number;
};

function useIsMobile(breakpointPx = 980) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mq = window.matchMedia(`(max-width: ${breakpointPx}px)`);
    const apply = () => setIsMobile(mq.matches);

    apply();

    // Safari fallback
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', apply);
      return () => mq.removeEventListener('change', apply);
    }

    mq.addListener(apply);
    return () => mq.removeListener(apply);
  }, [breakpointPx]);

  return isMobile;
}

export default function ProjectsShowcase({ projects, stickyTop = 90 }: Props) {
  const isMobile = useIsMobile(980);

  const [activeId, setActiveId] = useState(projects[0]?.id ?? '');
  const slotRefs = useRef<Record<string, HTMLElement | null>>({});

  const active = useMemo(
    () => projects.find((p) => p.id === activeId) ?? projects[0],
    [activeId, projects]
  );

  const activeIndex = useMemo(() => {
    const idx = projects.findIndex((p) => p.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [activeId, projects]);

  // ✅ Desktop: IntersectionObserver + slots
  useEffect(() => {
    if (isMobile) return;

    const els = projects
      .map((p) => slotRefs.current[p.id])
      .filter(Boolean) as HTMLElement[];

    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        const id = (visible?.target as HTMLElement | undefined)?.dataset?.pid;
        if (id) setActiveId(id);
      },
      { threshold: [0.35, 0.5, 0.65] }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [projects, isMobile]);

  function selectProject(id: string) {
    setActiveId(id);
  }

  function scrollTo(id: string) {
    if (isMobile) {
      selectProject(id);
      return;
    }
    const el = slotRefs.current[id];
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function prev() {
    const idx = Math.max(0, activeIndex - 1);
    const id = projects[idx]?.id;
    if (id) scrollTo(id);
  }

  function next() {
    const idx = Math.min(projects.length - 1, activeIndex + 1);
    const id = projects[idx]?.id;
    if (id) scrollTo(id);
  }

  return (
    <section
      id="projects"
      className={s.wrap}
      style={{ ['--stickyTop' as never]: `${stickyTop}px` } as React.CSSProperties}
    >
      <div className="container">
        <div className={s.grid}>
          {/* LEFT */}
          <aside className={s.left}>
            <div className={s.leftBody}>
              {/* RAIL (siempre junto al texto, NO al lado de la imagen) */}
              <nav className={s.rail} aria-label="Navegación de proyectos">
                <button
                  type="button"
                  className={s.railBtn}
                  onClick={prev}
                  disabled={activeIndex === 0}
                  aria-label="Proyecto anterior"
                >
                  <span className={s.chevUp} />
                </button>

                <div className={s.railTrack}>
                  {projects.map((p) => {
                    const isActive = p.id === activeId;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        className={`${s.railDot} ${isActive ? s.railDotActive : ''}`}
                        onClick={() => scrollTo(p.id)}
                        aria-label={`Ver ${p.title}`}
                        aria-current={isActive ? 'true' : 'false'}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  className={s.railBtn}
                  onClick={next}
                  disabled={activeIndex === projects.length - 1}
                  aria-label="Siguiente proyecto"
                >
                  <span className={s.chevDown} />
                </button>
              </nav>

              {/* CONTENIDO */}
              <div className={s.leftContent}>
                <h2 className={s.kicker}>Proyectos destacados</h2>

                <div className={s.headline}>
                  <div className={s.title}>{active?.title}</div>
                  <div className={s.sub}>{active?.subtitle}</div>
                </div>

                <p className={s.desc}>{active?.description}</p>

                <div className={s.tags}>
                  {active?.tags?.map((t) => (
                    <span key={t} className={s.tag}>
                      {t}
                    </span>
                  ))}
                </div>

                {active?.href ? (
                  <a className={s.view} href={active.href}>
                    — VER GITHUB
                  </a>
                ) : null}
              </div>
            </div>
          </aside>

          {/* RIGHT */}
          <div className={s.right}>
            {/* ✅ Desktop: frame sticky con imágenes encimadas */}
            {!isMobile ? (
              <>
                <div className={s.frame} aria-label="Preview">
                  {projects.map((p) => (
                    <img
                      key={p.id}
                      className={`${s.preview} ${p.id === activeId ? s.previewActive : ''}`}
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  ))}
                </div>

                <div className={s.slots} aria-hidden="true">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      data-pid={p.id}
                      ref={(el) => {
                        slotRefs.current[p.id] = el;
                      }}
                      className={s.slot}
                    />
                  ))}
                </div>
              </>
            ) : (
              /* ✅ Mobile: 1 sola imagen (sin slots => sin huecote) */
              <div className={s.frameMobile} aria-label="Preview">
                {active?.image ? (
                  <img
                    className={s.previewMobile}
                    src={active.image}
                    alt={active.title}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                ) : null}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
