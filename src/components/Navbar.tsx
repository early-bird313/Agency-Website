'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AGENCY_INFO } from '@/lib/constants';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Our Works', href: '/our-works' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
  ];

  const isLinkActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="mx-auto flex flex-col items-center">
        {/* Always-on Centered Floating White Pill Navbar Box */}
        <div className="pointer-events-auto w-full max-w-md md:w-auto md:max-w-none bg-white/95 backdrop-blur-xl border border-stone-200/95 rounded-full p-1.5 pl-4 md:pl-6 shadow-[0_12px_34px_-8px_rgba(10,17,40,0.15),0_2px_8px_-2px_rgba(10,17,40,0.06)] flex items-center justify-between md:justify-start gap-4 md:gap-7 lg:gap-10">
          {/* 1. Left: Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 group py-0.5"
            aria-label={AGENCY_INFO.name}
          >
            <Image
              src="/images/logo-mark.png"
              alt={AGENCY_INFO.name}
              width={279}
              height={248}
              className="h-8 sm:h-9 w-auto object-contain group-hover:scale-105 transition-transform duration-200"
              priority
            />
          </Link>

          {/* 2. Middle: Five Navigation Options */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-5 lg:gap-7 text-[13px] lg:text-sm"
          >
            {navLinks.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`whitespace-nowrap transition-colors duration-200 py-1 relative ${
                    active
                      ? 'text-blue-600 font-semibold'
                      : 'text-stone-700 hover:text-stone-950 font-medium'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* 3. Right: "Let's Talk" Pill Button (Desktop) */}
          <a
            href={AGENCY_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center shrink-0 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs tracking-wider uppercase px-5 lg:px-6 h-10 rounded-full transition-all duration-200 shadow-xs hover:shadow-md active:scale-95 whitespace-nowrap"
          >
            Let&apos;s Talk
          </a>

          {/* Mobile Controls Inside White Pill (< md) */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <a
              href={AGENCY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] tracking-wider uppercase px-4 h-9 rounded-full transition-all active:scale-95 whitespace-nowrap"
            >
              Let&apos;s Talk
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-800 flex items-center justify-center transition-colors focus:outline-none"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Floating White Dropdown Card */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="pointer-events-auto md:hidden mt-2.5 w-full max-w-md bg-white/95 backdrop-blur-xl border border-stone-200/95 rounded-3xl p-3 shadow-[0_18px_40px_-10px_rgba(10,17,40,0.18)] flex flex-col gap-1"
          >
            {navLinks.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-medium px-4 py-2.5 rounded-2xl transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-600 font-semibold border border-blue-200/80'
                      : 'text-stone-700 hover:bg-stone-100 hover:text-stone-950'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
