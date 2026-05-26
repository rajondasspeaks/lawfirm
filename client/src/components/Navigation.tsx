import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'wouter';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Practice Areas', href: '/practice-areas' },
    { label: 'Attorneys', href: '/attorneys' },
    { label: 'Case Results', href: '/case-results' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-400 ${
        isScrolled
          ? 'bg-[rgba(10,14,39,0.98)] backdrop-blur-md shadow-lg'
          : 'bg-[rgba(10,14,39,0.95)] backdrop-blur-md'
      }`}
      style={{
        borderBottom: `1px solid rgba(212, 175, 55, 0.1)`,
        padding: isScrolled ? '1rem 3rem' : '1.5rem 3rem',
      }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <a
            className="text-2xl font-bold tracking-wider"
            style={{ color: '#d4af37', fontFamily: "'Cormorant Garamond', serif" }}
          >
            B&H
          </a>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex gap-12 items-center">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a
                className="text-sm font-medium tracking-wide transition-all duration-400 relative group"
                style={{ color: '#e0e0e0' }}
              >
                {link.label}
                <span
                  className="absolute bottom-[-5px] left-0 w-0 h-0.5 group-hover:w-full transition-all duration-400"
                  style={{ backgroundColor: '#d4af37' }}
                />
              </a>
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger Menu */}
        <button
          className="md:hidden p-2 transition-all duration-300"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ color: '#d4af37' }}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden absolute top-full left-0 right-0 flex flex-col gap-4 p-6 animate-slide-in-down"
          style={{
            background: 'rgba(10, 14, 39, 0.98)',
            borderBottom: `1px solid rgba(212, 175, 55, 0.2)`,
          }}
        >
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a
                className="text-sm font-medium tracking-wide py-2 transition-all duration-300 hover:pl-2"
                style={{ color: '#e0e0e0' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
