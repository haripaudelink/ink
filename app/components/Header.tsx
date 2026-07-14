"use client";

import type { MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function Header() {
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
            <img src="/ink-new-logo.jpeg" alt="INK Consult logo" className="h-14 w-14 object-contain" />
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
          className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-400"
        >
          Get in Touch
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </header>
  );
}