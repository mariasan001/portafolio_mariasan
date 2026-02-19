import React from 'react';
import {
  Layout,
  Palette,
  Gauge,
  ShieldCheck,
  Server,
  Workflow,
} from 'lucide-react';
import s from './ToolboxSection.module.css';

type Item = { label: string };
type Group = {
  icon: React.ElementType;
  title: string;
  desc: string;
  items: readonly Item[];
};

const GROUPS: readonly Group[] = [
  {
    icon: Layout,
    title: 'Frontend',
    desc: 'Interfaces escalables y componentes consistentes.',
    items: [
      { label: 'Next.js (App Router)' },
      { label: 'React' },
      { label: 'TypeScript' },
      { label: 'Vue' },
    ],
  },
  {
    icon: Palette,
    title: 'UI / Design System',
    desc: 'Estilo sólido, tokens y coherencia visual.',
    items: [
      { label: 'CSS Modules' },
      { label: 'Design Tokens (:root)' },
      { label: 'Figma' },
      { label: 'Component Libraries (custom)' },
    ],
  },
  {
    icon: Gauge,
    title: 'Performance',
    desc: 'Se siente rápido, se ve limpio, se mantiene bien.',
    items: [
      { label: 'Optimización de render' },
      { label: 'Carga & skeletons' },
      { label: 'Accesibilidad base' },
      { label: 'Microinteracciones' },
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Calidad',
    desc: 'Código legible, tipado estricto y estructura real.',
    items: [
      { label: 'ESLint / convenciones' },
      { label: 'Arquitectura por features' },
      { label: 'DTOs / modelos / mappers' },
      { label: 'Testing (cuando aplica)' },
    ],
  },
  {
    icon: Workflow,
    title: 'Integración',
    desc: 'Consumo de APIs y flujos de producto.',
    items: [
      { label: 'REST / auth flows' },
      { label: 'Manejo de estados' },
      { label: 'Errores y validación' },
      { label: 'Formularios complejos' },
    ],
  },
  {
    icon: Server,
    title: 'Backend (light)',
    desc: 'Lo necesario para que el front vuele con orden.',
    items: [
      { label: 'FastAPI (integración)' },
      { label: 'Endpoints & contratos' },
      { label: 'DB (consumo / modelos)' },
      { label: 'Documentación' },
    ],
  },
] as const;

export default function ToolboxSection() {
  return (
    <section id="toolbox" className={s.wrap} aria-label="Toolbox">
      <div className="container">
        <header className={s.header}>
          <div className={s.kicker}>Toolbox</div>

          <h2 className={s.title}>
            Mi stack, contado como herramientas para crear experiencias que funcionan.
        </h2>

          <p className={s.text}>
            Lo que uso para transformar ideas en interfaces claras, rápidas y bien pensadas, listas para crecer sin perder orden.
          </p>

        </header>

        <div className={s.grid} role="list">
          {GROUPS.map((g) => {
            const Icon = g.icon;
            return (
              <article key={g.title} className={s.card} role="listitem">
                <div className={s.cardTop} aria-hidden="true" />

                <div className={s.top}>
                  <div className={s.icon} aria-hidden="true">
                    <Icon size={18} />
                  </div>

                  <div className={s.meta}>
                    <h3 className={s.cardTitle}>{g.title}</h3>
                    <p className={s.cardDesc}>{g.desc}</p>
                  </div>
                </div>

                <div className={s.chips}>
                  {g.items.map((it) => (
                    <span key={it.label} className={s.chip}>
                      {it.label}
                    </span>
                  ))}
                </div>

                <div className={s.shine} aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
