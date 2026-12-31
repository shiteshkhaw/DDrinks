import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useOrder } from '../context/OrderContext';
import { formatINR } from '../data/menu';

const NAV_LINKS = [
  { id: 'build', label: 'Build a float' },
  { id: 'menu', label: 'Menu' },
  { id: 'range', label: 'Range' },
  { id: 'tray', label: 'Build a tray' },
  { id: 'melt', label: 'Cheese pull' },
  { id: 'offers', label: 'Specials' },
];

interface NavBarProps {
  activeSection: string;
  logoVariant: 'light' | 'dark';
}

export const NavBar: React.FC<NavBarProps> = ({ activeSection, logoVariant }) => {
  const { totalCount, totalPrice, lastAdded } = useOrder();
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      <div className="nav-rail h-[9px] w-full" />

      <div className="max-w-[1600px] mx-auto px-3 sm:px-6 flex items-start justify-between">
        <button
          onClick={() => scrollTo('hero')}
          className="pointer-events-auto mt-2.5 sm:mt-3 transition-transform hover:scale-105"
          aria-label="D'Drinks Home"
        >
          <img
            src={logoVariant === 'dark' ? '/images/ddrinks-logo-dark.png' : '/images/ddrinks-logo-light.png'}
            alt="D'Drinks"
            className="h-11 sm:h-14 w-auto object-contain transition-all duration-500"
          />
        </button>

        {/* Desktop hanging café tickets */}
        <nav className="hidden lg:flex items-start gap-1.5 pointer-events-auto">
          {NAV_LINKS.map((link) => {
            const active = activeSection === link.id;
            return (
              <motion.button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                animate={{ y: active ? 4 : 0 }}
                whileHover={{ y: 5 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className={`ticket-edge px-6 pt-2.5 pb-4 text-[13px] font-extrabold tracking-tight shadow-md transition-colors ${
                  active
                    ? 'bg-[#4A2312] text-[#D4B46A]'
                    : 'bg-[#FBF2DD] text-[#3A190C] hover:bg-[#F5E4BE]'
                }`}
              >
                {link.label}
              </motion.button>
            );
          })}
        </nav>

        {/* Mobile menu dropdown */}
        <div className="lg:hidden pointer-events-auto relative">
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="ticket-edge bg-[#FBF2DD] text-[#3A190C] px-5 pt-2 pb-3.5 text-xs font-extrabold flex items-center gap-1.5 shadow-md"
          >
            {mobileOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            Menu
          </button>
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute left-1/2 -translate-x-1/2 mt-2 w-44 bg-[#FBF2DD] text-[#3A190C] rounded-xl shadow-2xl overflow-hidden py-1.5 border border-[#4A2312]/15"
              >
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`w-full text-left px-4 py-2 text-sm font-bold ${
                      activeSection === link.id ? 'bg-[#4A2312] text-[#D4B46A]' : 'hover:bg-[#EBD5A5]'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Order Ticket */}
        <motion.button
          onClick={() => scrollTo('order')}
          whileHover={{ y: 4 }}
          animate={lastAdded ? { scale: [1, 1.08, 1] } : {}}
          className="pointer-events-auto ticket-edge bg-[#FBF2DD] text-[#3A190C] px-4 sm:px-6 pt-2 pb-3.5 text-xs sm:text-[13px] font-extrabold shadow-md min-w-[98px] sm:min-w-[138px] tabular-nums"
        >
          {totalCount > 0 ? `${totalCount} · ${formatINR(totalPrice)}` : 'Order'}
        </motion.button>
      </div>

      <AnimatePresence>
        {lastAdded && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-4 sm:right-6 top-16 bg-[#3A190C] text-[#D4B46A] text-xs font-bold px-3.5 py-2 rounded-full shadow-xl"
          >
            + Added {lastAdded}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
