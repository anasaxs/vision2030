'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

function isNavActive(pathname: string, href: string) {
  if (pathname === href) return true;
  if (href === '/') return false;
  return pathname.startsWith(`${href}/`);
}

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/vision', label: 'Vision Realizations' },
  { href: '/progress', label: 'Progress' },
  { href: '/initiatives', label: 'Initiatives' },
  { href: '/programs', label: 'Programs' },
  { href: '/reports', label: 'Reports' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? 'bg-black backdrop-blur-xl shadow-lg shadow-black/10 border-b border-white/5'
          : 'bg-transparent backdrop-blur-none'
          }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3 sm:py-4 lg:px-8">
          <Link
            href="/"
            className="group flex shrink-0 items-center opacity-95 transition-opacity duration-300 hover:opacity-100"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="relative h-14 w-[200px] sm:h-16 sm:w-[240px] md:h-[72px] md:w-[280px] lg:h-20 lg:w-[320px]"
            >
              <Image
                src="/images/v2030-cropped.svg"
                alt="Vision 2030"
                fill
                className="object-contain object-left"
                sizes="(max-width: 640px) 200px, (max-width: 1024px) 280px, 320px"
                priority
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = isNavActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${active
                    ? 'text-royal-green'
                    : 'text-white/80 hover:text-white'
                    }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  <motion.span
                    className={
                      active
                        ? 'absolute inset-0 rounded-lg bg-royal-green/20'
                        : 'absolute inset-0 rounded-lg bg-white/5'
                    }
                    initial={false}
                    animate={{ opacity: active ? 1 : 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </Link>
              );
            })}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            {/* CTA Button */}
            <Link href="/">
              <motion.span
                className="hidden rounded-full bg-royal-green px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-royal-green/25 transition-all duration-300 hover:bg-royal-green/90 hover:shadow-royal-green/40 sm:inline-block"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                Explore Dashboard
              </motion.span>
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg lg:hidden"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <div className="flex h-5 w-6 flex-col items-center justify-center">
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { rotate: 45, y: 0 }
                      : { rotate: 0, y: -4 }
                  }
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute h-[2px] w-6 rounded-full bg-white"
                />
                <motion.span
                  animate={mobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                  className="absolute h-[2px] w-6 rounded-full bg-white"
                />
                <motion.span
                  animate={
                    mobileMenuOpen
                      ? { rotate: -45, y: 0 }
                      : { rotate: 0, y: 4 }
                  }
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute h-[2px] w-6 rounded-full bg-white"
                />
              </div>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#0A1628]/98 backdrop-blur-2xl"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Menu Content */}
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="relative flex h-full flex-col items-center justify-center gap-2 px-6"
            >
              {navLinks.map((link, index) => {
                const active = isNavActive(pathname, link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.15 + index * 0.05,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block rounded-xl px-6 py-3 text-center text-2xl font-medium transition-colors duration-300 ${active
                        ? 'text-royal-green'
                        : 'text-white/80 hover:text-[#D4A853]'
                        }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}

              {/* Mobile CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.15 + navLinks.length * 0.05,
                }}
                className="mt-6"
              >
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-block rounded-full bg-[#1B6B4A] px-8 py-3 text-lg font-semibold text-white shadow-lg shadow-[#1B6B4A]/25 transition-all duration-300 hover:bg-[#1B6B4A]/90"
                >
                  Explore Dashboard
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
