// src/components/FooterSection/FooterSection.tsx
'use client';

import React from 'react';
import { ArrowUpRight, Mail, Github, MessageCircle } from 'lucide-react';
import s from './FooterSection.module.css';

type Props = {
  name?: string;          // "María Sandoval"
  email?: string;         // "sagma001@gmail.com"
  github?: string;        // "https://github.com/mariasan001"
  whatsapp?: string;      // "5217292324754"
};

function waLink(phone: string, text?: string) {
  const clean = phone.replace(/[^\d]/g, '');
  const msg = encodeURIComponent(text ?? 'Hola María, vi tu portafolio. ¿Podemos platicar?');
  return `https://wa.me/${clean}?text=${msg}`;
}

export default function FooterSection({
  name = 'María Sandoval',
  email = 'sagma001@gmail.com',
  github = 'https://github.com/mariasan001',
  whatsapp = '5217292324754',
}: Props) {
  const year = new Date().getFullYear();
  const whatsappHref = waLink(whatsapp);

  return (
    <footer className={s.wrap} aria-label="Footer">
      <div className="container">
        <div className={s.inner}>
          <div className={s.brand}>
            <div className={s.title}>{name}</div>

            <p className={s.note}>
              Desarrollado con intención: diseño claro, arquitectura limpia y detalles que hacen
              que el producto se sienta bien.
            </p>

            <div className={s.made}>
              <span className={s.badge}>Hecho por mí</span>
              <span className={s.dot} aria-hidden="true" />
              <span className={s.copy}>© {year}</span>
            </div>
          </div>

          <div className={s.contact} id="contact">
            <div className={s.contactTitle}>Contacto</div>

            <div className={s.links} role="list">
              <a className={s.link} href={`mailto:${email}`} role="listitem">
                <span className={s.linkIcon} aria-hidden="true">
                  <Mail size={16} />
                </span>
                <span className={s.linkText}>{email}</span>
                <ArrowUpRight size={16} className={s.out} aria-hidden="true" />
              </a>

              <a className={s.link} href={github} target="_blank" rel="noreferrer" role="listitem">
                <span className={s.linkIcon} aria-hidden="true">
                  <Github size={16} />
                </span>
                <span className={s.linkText}>GitHub</span>
                <ArrowUpRight size={16} className={s.out} aria-hidden="true" />
              </a>

              <a
                className={`${s.link} ${s.linkPrimary}`}
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                role="listitem"
                aria-label="Contactar por WhatsApp"
              >
                <span className={s.linkIcon} aria-hidden="true">
                  <MessageCircle size={16} />
                </span>
                <span className={s.linkText}>WhatsApp</span>
                <ArrowUpRight size={16} className={s.out} aria-hidden="true" />
              </a>
            </div>

            <div className={s.cta}>
              ¿Colaboramos?{' '}
              <a className={s.ctaLink} href={whatsappHref} target="_blank" rel="noreferrer">
                Escríbeme por WhatsApp
              </a>
              .
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
