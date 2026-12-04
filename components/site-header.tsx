
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Technology', href: '#technology' },
  { label: 'Orbital Data Centres', href: '#orbital' },
  { label: 'Applications', href: '#applications' },
  { label: 'Sustainability', href: '#sustainability' },
  { label: 'Investors', href: '#investors' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const sections = links
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: '-90px 0px -55% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  function navigate() {
    setOpen(false);
  }

  return (
    <header className="site-header">
      <div className="nav-shell">

        <a
          href="#home"
          className="brand"
          aria-label="SkyCloud home"
          onClick={navigate}
        >
          <Image
            src="/images/skycloud-logo-horizontal.webp"
            alt="SkyCloud"
            width={210}
            height={60}
            priority
          />
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={active === link.href.slice(1) ? 'active' : ''}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          className="nav-contact"
          href="#contact"
          onClick={navigate}
        >
          Contact Us <ArrowUpRight size={14} />
        </a>

        <button
          className="mobile-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {[...links, { label: 'Contact', href: '#contact' }].map(
            (link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={navigate}
                className={
                  active === link.href.slice(1) ? 'active' : ''
                }
              >
                {link.label}
              </a>
            )
          )}
        </nav>
      )}
    </header>
  );
}
