"use client";

import SiteImage from "./SiteImage";
import { useEffect, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const menuLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const pathname = usePathname();
  const router = useRouter();

  const scrollToTop = () => {
    if (typeof window === 'undefined') return;
    const topElement = document.getElementById('top');
    if (topElement) {
      topElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (window.location.hash !== '#top') {
      history.replaceState(null, '', '/#top');
    }
  };

  const handleHomeClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (typeof window === 'undefined') return;
    if (pathname === '/') {
      e.preventDefault();
      scrollToTop();
    } else {
      router.push('/#top');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950 text-white shadow-2xl shadow-slate-950/40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/#top" aria-label="Go to home" onClick={handleHomeClick} className="inline-flex items-center gap-4">
          <div className="bg-white p-1 rounded-sm shadow-md">
            <SiteImage sizes="56px" src="/ink-new-logo.jpeg" alt="INK Consult logo" className="h-14 w-14 object-contain" />
          </div>
          <span className="text-base font-semibold tracking-[0.08em] text-slate-100">INK Consult Pvt. Ltd.</span>
        </Link>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-slate-100">
            <li>
                <Link href="/#top" onClick={handleHomeClick} className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition-colors hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="/services" className="transition-colors hover:text-white">
                Services
              </Link>
            </li>
            <li>
              <Link href="/projects" className="transition-colors hover:text-white">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition-colors hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <Link
          href="/contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-400"
        >
          Get in Touch
          <span aria-hidden="true">→</span>
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-700 md:hidden"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
            <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Main menu" className="border-t border-slate-800 px-6 py-3 md:hidden">
          <Link
            href="/#top"
            onClick={(e) => {
              setMenuOpen(false);
              handleHomeClick(e);
            }}
            className="block py-3 font-medium"
          >
            Home
          </Link>
          {menuLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="block py-3 font-medium">
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}