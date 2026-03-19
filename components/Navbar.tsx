'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TalkToUsModal } from './TalkToUsModal';
import { services } from '@/constants/services';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { 
      name: 'Services', 
      href: '/services',
      dropdown: services.map(s => ({ name: s.title, href: `/services/${s.slug}` }))
    },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#09162A]/95 backdrop-blur-md shadow-lg border-b border-[#00A9B0]/20'
          : 'bg-[#09162A]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-2">
            {/* <div className="w-10 h-10 bg-[#00A9B0] rounded-lg flex items-center justify-center shadow-lg shadow-[#00A9B0]/20">
              <span className="text-white font-bold text-xl">IT</span>
            </div> */}
          <div className="flex items-center">
  <Image
    src="/logo.png"
    alt="Techversoft Logo"
    width={60}
    height={60}
    className="object-contain"
  />
</div>
            <span className="text-2xl font-bold text-white tracking-tight">
              {process.env.NEXT_PUBLIC_COMPANY_NAME || 'IT Solutions'}
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <Link
                  href={link.href}
                  className="text-slate-300 hover:text-[#00A9B0] transition-colors duration-200 font-medium flex items-center gap-1 py-4"
                >
                  {link.name}
                  {link.dropdown && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />}
                </Link>
                {link.dropdown && (
                  <div className="absolute top-full left-0 w-64 bg-[#09162A] border border-[#00A9B0]/20 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 p-2">
                    {link.dropdown.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        className="block px-4 py-3 text-sm text-slate-300 hover:text-white hover:bg-[#00A9B0]/20 rounded-lg transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <TalkToUsModal triggerClassName="bg-[#00A9B0] hover:bg-[#008f99] text-white border-none shadow-lg shadow-[#00A9B0]/20 transition-all font-bold px-8 py-6 rounded-xl scale-105 hover:scale-110 active:scale-95" />
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-[#00A9B0] rounded-lg hover:bg-slate-800 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#09162A] border-t border-slate-800 shadow-lg">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <div key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => !link.dropdown && setIsOpen(false)}
                  className="flex justify-between items-center text-slate-300 hover:text-[#00A9B0] transition-colors duration-200 font-medium py-2"
                >
                  {link.name}
                </Link>
                {link.dropdown && (
                  <div className="pl-4 mt-2 space-y-2 border-l border-[#00A9B0]/20">
                    {link.dropdown.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        onClick={() => setIsOpen(false)}
                        className="block text-sm text-slate-400 hover:text-[#00A9B0] py-1"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4">
              <TalkToUsModal triggerClassName="w-full bg-[#00A9B0] hover:bg-[#008f99] text-white border-none font-bold h-14 rounded-xl" />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
