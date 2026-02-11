
import React, { useState } from 'react';
import Logo from './Logo';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Trang chủ', href: '#home' },
    { name: 'Giới thiệu', href: '#about' },
    { name: 'Dịch vụ', href: '#services' },
    { name: 'Liên hệ', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-xl py-2' : 'bg-transparent py-4'
    }`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <a href="#home" className="block">
          <Logo 
            variant={isScrolled ? 'dark' : 'light'} 
          />
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-bold uppercase tracking-wide hover:text-amber-500 transition-colors ${
                isScrolled ? 'text-blue-900' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:0569555155"
            className="bg-amber-500 text-blue-950 px-6 py-2 rounded-xl font-black text-sm shadow-lg hover:bg-amber-400 transition-all active:scale-95"
          >
            0569.555.155
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <div className={`w-8 h-1 mb-1 rounded-full transition-all ${isScrolled ? 'bg-blue-900' : 'bg-white'}`}></div>
          <div className={`w-8 h-1 mb-1 rounded-full transition-all ${isScrolled ? 'bg-blue-900' : 'bg-white'}`}></div>
          <div className={`w-8 h-1 rounded-full transition-all ${isScrolled ? 'bg-blue-900' : 'bg-white'}`}></div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-blue-950 z-[110] flex flex-col items-center justify-center gap-8 transition-transform duration-500 ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-6 right-6 text-white text-4xl">&times;</button>
        {navLinks.map((link) => (
          <a key={link.name} href={link.href} className="text-2xl font-black text-white" onClick={() => setIsMobileMenuOpen(false)}>{link.name}</a>
        ))}
        <a href="tel:0569555155" className="bg-amber-500 text-blue-950 px-10 py-4 rounded-2xl font-black text-xl">GỌI NGAY</a>
      </div>
    </nav>
  );
};

export default Navbar;
