/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Projects', path: '/projects' },
    { name: 'Studio', path: '/studio' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-artistic-bg/95 backdrop-blur-sm">
      <div className="max-w-[1440px] mx-auto px-12 h-24 flex items-center justify-between">
        <Link to="/" className="text-2xl font-serif tracking-tighter font-bold uppercase transition-opacity hover:opacity-80">
          Curated Studio
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-[11px] uppercase tracking-[0.2em] font-semibold transition-all ${
                location.pathname === link.path 
                  ? 'border-b border-artistic-text pb-1' 
                  : 'opacity-40 hover:opacity-100'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <button className="px-8 py-4 bg-artistic-text text-white text-[10px] uppercase tracking-[0.2em] hover:bg-[#2C2C2C] transition-colors ml-4">
            Enquire
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 left-0 w-full bg-luxury-cream border-b border-luxury-charcoal/5 p-6 flex flex-col space-y-6"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-xs uppercase tracking-[0.2em] text-luxury-charcoal"
            >
              {link.name}
            </Link>
          ))}
          <button className="w-full py-3 border border-luxury-charcoal text-[10px] uppercase tracking-[0.2em]">
            Enquire
          </button>
        </motion.div>
      )}
    </nav>
  );
}
