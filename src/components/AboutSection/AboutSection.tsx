// src/components/AboutSection/AboutSection.tsx
'use client';

import { ArrowUpRight } from 'lucide-react';
import s from './AboutSection.module.css';

const WHATSAPP_NUMBER = '5217292324754';

function waLink(phone: string, text?: string) {
  const clean = phone.replace(/[^\d]/g, '');
  const msg = encodeURIComponent(text ?? 'Hola María, vi tu portafolio. ¿Podemos platicar?');
  return `https://wa.me/${clean}?text=${msg}`;
}

export default function AboutSection() {
  return (
    <section id="about" className={s.wrap} aria-label="Sobre mí">
      <div className="container">
        <div className={s.inner}>
          <div className={s.kicker}>Sobre mí</div>

          <h2 className={s.title2}>
            María Sandoval
            <span className={s.role}>Frontend &amp; Product Experience</span>
          </h2>

          <p className={s.text2}>
            Diseño y construyo experiencias donde la intención se nota: claridad visual, estructura
            sólida y detalles que hacen que el producto se sienta natural.
          </p>

          <p className={s.text3}>
            Estoy involucrada desde el inicio: levantamiento, prototipo y definición de flujos,
            hasta la implementación del frontend con arquitectura limpia y escalable.
          </p>

          <div className={s.editorialLinks}>
            <a
              className={s.miniLink}
              href="https://github.com/mariasan001"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={14} />
            </a>

            <a
              className={`${s.miniLink} ${s.miniLinkPrimary}`}
              href={waLink(WHATSAPP_NUMBER)}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp <ArrowUpRight size={14} />
            </a>

            <a className={s.miniLink} href="#projects">
              Ver proyectos <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
