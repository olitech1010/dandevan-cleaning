'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { 
    name: 'Services', 
    href: '/services',
    dropdown: [
      { name: 'Residential Cleaning', href: '/services/residential' },
      { name: 'Commercial Cleaning', href: '/services/commercial' },
      { name: 'Airbnb Cleaning', href: '/services/airbnb' },
      { name: 'Support Services', href: '/services/support' },
    ]
  },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-200 ease-out h-20 flex items-center',
          isScrolled 
            ? 'bg-white/95 backdrop-blur shadow-sm text-gray-900'
            : 'bg-primary text-white'
        )}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 z-50 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md">
            <span className="text-xl font-bold tracking-tight font-poppins">Dandevan</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              if (link.dropdown) {
                return (
                  <div 
                    key={link.name} 
                    className="relative group"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        'flex items-center gap-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md px-2 py-1',
                        pathname.startsWith(link.href) 
                          ? (isScrolled ? 'text-primary' : 'text-white')
                          : (isScrolled ? 'text-gray-600 hover:text-primary' : 'text-white/80 hover:text-white')
                      )}
                    >
                      {link.name}
                      <ChevronDown className="w-4 h-4" />
                    </Link>
                    
                    <AnimatePresence>
                      {servicesDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-0 mt-2 w-56 bg-white border border-gray-100 rounded-lg shadow-lg py-2 z-50"
                        >
                          {link.dropdown.map((sublink) => (
                            <Link
                              key={sublink.name}
                              href={sublink.href}
                              className={cn(
                                'block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors focus-visible:outline-none focus-visible:bg-gray-50',
                                pathname === sublink.href && 'bg-gray-50 text-primary font-medium'
                              )}
                            >
                              {sublink.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    'text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-md px-2 py-1',
                    pathname === link.href 
                      ? (isScrolled ? 'text-primary' : 'text-white')
                      : (isScrolled ? 'text-gray-600 hover:text-primary' : 'text-white/80 hover:text-white')
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className={cn(
                'h-10 px-4 text-sm font-medium rounded-lg inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                isScrolled 
                  ? 'bg-primary text-white hover:bg-blue-800' 
                  : 'bg-white text-primary hover:bg-gray-100'
              )}
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 z-50 relative"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className={cn("w-6 h-6", mobileMenuOpen ? "text-gray-900" : "")} />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 z-40 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[300px] bg-white z-40 shadow-xl flex flex-col md:hidden"
            >
              <div className="flex-1 overflow-y-auto pt-24 pb-6 px-6">
                <nav className="flex flex-col gap-6">
                  {NAV_LINKS.map((link) => {
                    if (link.dropdown) {
                      return (
                        <div key={link.name} className="flex flex-col gap-3">
                          <Link
                            href={link.href}
                            className={cn(
                              'text-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                              pathname === link.href || pathname.startsWith(link.href) ? 'text-primary' : 'text-gray-900'
                            )}
                          >
                            {link.name}
                          </Link>
                          <div className="flex flex-col gap-3 pl-4 border-l border-gray-100">
                            {link.dropdown.map((sublink) => (
                              <Link
                                key={sublink.name}
                                href={sublink.href}
                                className={cn(
                                  'text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                                  pathname === sublink.href ? 'text-primary font-medium' : 'text-gray-600'
                                )}
                              >
                                {sublink.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        className={cn(
                          'text-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                          pathname === link.href ? 'text-primary' : 'text-gray-900'
                        )}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>
              <div className="p-6 border-t border-gray-100">
                <Link
                  href="/contact"
                  className="w-full h-11 px-8 text-base font-medium rounded-lg bg-primary text-white hover:bg-blue-800 inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Get a Free Quote
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
