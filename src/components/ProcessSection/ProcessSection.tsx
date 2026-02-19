import React from 'react';
import {
  Rocket,
  Users,
  Brush,
  Smartphone,
  Wrench,
  Landmark,
  Globe,
  Sparkles,
} from 'lucide-react';
import s from './CareerTimelineSection.module.css';

type Step = {
  icon: React.ElementType;
  title: string;
  org: string;
  desc: string;
  tag: string;
};

const STEPS: readonly Step[] = [
  {
    icon: Rocket,
    title: 'Inicio creando soluciones',
    org: 'YottaSoft',
    desc: 'Arranqué con proyectos base y aprendizaje fuerte en construcción de interfaces. Menos teoría, más entregar y mejorar.',
    tag: 'Inicio',
  },
  {
    icon: Users,
    title: 'YottaSoft',
    org: 'Proyectos internos',
    desc: 'Participé en sistemas para escuelas: gestión de alumnos, control de acceso y flujos internos. Aquí aprendí a pensar en proceso, no solo en pantallas.',
    tag: 'Sistemas',
  },
  {
    icon: Brush,
    title: 'Branding + web con enfoque UX',
    org: 'WAO LAB',
    desc: 'Me moví más a diseño web y marca. Empecé a trabajar jerarquía, estructura y experiencia de usuario: que se vea bien y se entienda mejor.',
    tag: 'UX',
  },
  {
    icon: Smartphone,
    title: 'App móvil end-to-end desde Figma',
    org: 'Dirección General Conalep',
    desc: 'Construí una app móvil completa desde el empaquetado en Figma: toma de asistencia en escuelas, segmentación de alumnos, historial y reportes.',
    tag: 'Mobile',
  },
  {
    icon: Wrench,
    title: 'Reingeniería y rediseño de sistemas',
    org: 'Dirección General Conalep',
    desc: 'Me tocó mejorar productos existentes: rediseño visual, orden de flujos, ajustes internos y refactor para que el sistema sea usable y mantenible.',
    tag: 'Rework',
  },
  {
    icon: Landmark,
    title: 'Producto + front para modernizar procesos',
    org: 'Dirección General de Personal',
    desc: 'Actualmente desarrollo proyectos con mentalidad de producto: inventario de archivos, seguimiento en tiempo real y mejoras a sistemas obsoletos con enfoque UX.',
    tag: 'Actual',
  },
  {
    icon: Globe,
    title: 'Portal de Servicios como app',
    org: 'Dirección General de Personal',
    desc: 'Diseñé y construí un portal tipo aplicación: procesos internos, navegación clara y experiencia moderna para reemplazar flujos viejos y pesados.',
    tag: 'Plataforma',
  },
  {
    icon: Sparkles,
    title: 'Proyectos personales',
    org: 'Sintropía / DaBook / otros',
    desc: 'Paralelo al trabajo, construyo proyectos propios: identidad y estudio (Sintropía), plataforma creativa (DaBook) y sistemas para constancias/pagos.',
    tag: 'Side',
  },
] as const;

export default function CareerTimelineSection() {
  return (
    <section id="career" className={s.wrap} aria-label="Experiencia">
      <div className="container">
        <header className={s.header}>
          <div className={s.kicker}>Trayectoria</div>

          <h2 className={s.title}>
            Mi experiencia, contada como{' '}
            <span className={s.accent}>línea de tiempo</span>.
          </h2>

          <p className={s.text}>
            De construir pantallas a construir producto: procesos, UX, arquitectura y entrega real.
          </p>
        </header>

        <div className={s.timeline} role="list">
          {STEPS.map((st) => {
            const Icon = st.icon;
            return (
              <article key={`${st.org}-${st.title}`} className={s.item} role="listitem">
                {/* rail izquierdo */}
                <div className={s.rail} aria-hidden="true">
                  <span className={s.dot} />
                  <span className={s.line} />
                </div>

                {/* card */}
                <div className={s.card}>
                  <div className={s.cardTop}>
                    <div className={s.icon} aria-hidden="true">
                      <Icon size={18} />
                    </div>

                    <div className={s.meta}>
                      <div className={s.orgRow}>
                        <span className={s.org}>{st.org}</span>
                        <span className={s.tag}>{st.tag}</span>
                      </div>

                      <h3 className={s.cardTitle}>{st.title}</h3>
                    </div>
                  </div>

                  <p className={s.cardDesc}>{st.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
