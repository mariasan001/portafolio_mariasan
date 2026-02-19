// src/components/Hero/Hero.tsx
import type { ReactNode } from 'react';
import s from './Hero.module.css';

type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

type Props = {
  badge?: string;
  name: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  value?: ReactNode;

  primaryLabel: string;
  primaryHref: string;

  secondaryLabel?: string;
  secondaryHref?: string;

  links?: LinkItem[];
};

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

export default function Hero({
  badge = 'Frontend & Product Experience',
  name,
  title,
  subtitle,
  value,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  links = [],
}: Props) {
  return (
    <section className={s.hero} aria-label="Hero">
      <div className="container">
        <div className={s.inner}>
          <div className={s.badgeWrap}>
            <span className={s.badge}>{badge}</span>
          </div>

          <div className={s.name}>{name}</div>

          <h1 className={s.title}>{title}</h1>

          {subtitle ? <p className={s.subtitle}>{subtitle}</p> : null}

          {value ? <p className={s.value}>{value}</p> : null}

          <div className={s.ctaRow}>
            <a className={s.primary} href={primaryHref}>
              {primaryLabel}
            </a>

            {secondaryLabel && secondaryHref ? (
              <a
                className={s.secondary}
                href={secondaryHref}
                target="_blank"
                rel="noreferrer"
              >
                {secondaryLabel}
              </a>
            ) : null}
          </div>

          {links.length ? (
            <div className={s.links} aria-label="Enlaces">
              {links.map((l) => {
                const external = l.external ?? isExternalHref(l.href);
                return (
                  <a
                    key={`${l.label}-${l.href}`}
                    className={s.link}
                    href={l.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                  >
                    {l.label}
                  </a>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
