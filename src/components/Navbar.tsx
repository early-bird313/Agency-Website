'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AGENCY_INFO } from '@/lib/constants';
import { MessageSquare, Menu, X, ArrowUpRight, Shield } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Our Works', href: '/our-works' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-xs border-b border-[#E8E2D8] py-3.5'
          : 'bg-[#FAF8F5]/85 backdrop-blur-sm border-b border-[#E8E2D8]/50 py-4.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Logo + "SmartRise Studio" */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-xs border border-[#E8E2D8] bg-white flex items-center justify-center group-hover:scale-105 transition-transform">
              <Image
                src={AGENCY_INFO.logo}
                alt={AGENCY_INFO.name}
                fill
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg sm:text-xl tracking-tight text-stone-900 group-hover:text-blue-600 transition-colors">
                SmartRise Studio
              </span>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-stone-400 -mt-1 hidden sm:block">
                Digital Agency
              </span>
            </div>
          </Link>

          {/* Center: 5 Navigation Links (Home, Services, Our Works, About Us, Contact Us) */}
          <nav className="hidden sm:flex items-center gap-5 md:gap-7 text-xs sm:text-sm font-medium text-stone-600">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors py-1 relative ${
                    isActive
                      ? 'text-blue-600 font-semibold after:w-full after:h-0.5 after:bg-blue-600 after:absolute after:bottom-0 after:left-0'
                      : 'hover:text-stone-900 hover:after:w-full after:w-0 after:h-0.5 after:bg-stone-400 after:absolute after:bottom-0 after:left-0 after:transition-all'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: "Let's Talk" Button */}
          <div className="hidden sm:flex items-center gap-3 md:gap-4">
            <Link
              href="/admin"
              className="text-xs text-stone-400 hover:text-stone-700 transition-colors flex items-center gap-1 px-2 py-1 rounded-md"
              title="Admin Portal"
            >
              <Shield className="w-3.5 h-3.5" />
            </Link>

            <a
              href={AGENCY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-xs hover:shadow-md transition-all active:scale-95"
            >
              <MessageSquare className="w-4 h-4 fill-white/20" />
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={AGENCY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-white bg-blue-600 rounded-full"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-stone-950 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden mt-3 pt-3 pb-4 border-t border-[#E8E2D8] flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-medium px-3 py-2 rounded-xl transition-colors ${
                  pathname === item.href
                    ? 'text-blue-600 bg-blue-50/80 font-semibold'
                    : 'text-stone-700 hover:bg-stone-100/70'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-[#E8E2D8] flex items-center justify-between px-2">
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs text-stone-500 hover:text-stone-900 flex items-center gap-1.5"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin Login</span>
              </Link>
              <a
                href={AGENCY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-white bg-blue-600 px-3.5 py-1.5 rounded-full"
              >
                Let&apos;s Talk
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
