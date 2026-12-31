import React from 'react';
import { motion } from 'framer-motion';
import { CafeGlass } from './CafeGlass';

export const FooterPlayground: React.FC = () => {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="wall-texture relative min-h-[92svh] w-full overflow-hidden bg-[#D4B46A] text-[#3A190C] flex flex-col justify-between pt-24 pb-8 px-5 sm:px-10 select-none snap-start">
      <div className="leaf-shadows opacity-20" />

      <div className="relative flex-1 flex items-center justify-center min-h-[380px]">
        <img
          src="/images/ddrinks-logo-dark.png"
          alt="D'Drinks"
          className="w-[78%] max-w-[680px] h-auto object-contain opacity-95 drop-shadow-[0_18px_22px_rgba(60,26,8,0.18)]"
        />

        {[
          { left: '8%', bottom: '12%', liquid: '#5C2C16', rot: -10 },
          { left: '78%', bottom: '14%', liquid: '#0D7A9E', rot: 9 },
          { left: '22%', top: '12%', liquid: '#6D1A36', rot: -14 },
          { left: '68%', top: '10%', liquid: '#5F9359', rot: 12 },
        ].map((g, i) => (
          <motion.div
            key={i}
            drag
            dragElastic={0.45}
            initial={{ y: -120, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1, rotate: g.rot }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.12, cursor: 'grab' }}
            className="hidden sm:block absolute"
            style={{ left: g.left, bottom: g.bottom, top: g.top }}
          >
            <CafeGlass liquidColor={g.liquid} className="w-24 md:w-28 h-auto drop-shadow-2xl" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-20 max-w-[1440px] w-full mx-auto pt-6 border-t border-[#3A190C]/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="font-extrabold text-base leading-tight">
          Sip cold.
          <br />
          Stay for the Maggi.
        </div>

        <div className="grid grid-cols-3 gap-x-8 gap-y-1.5 text-xs sm:text-sm font-bold">
          <button onClick={() => scrollTo('hero')} className="text-left hover:text-[#6D1A36]">Floats</button>
          <button onClick={() => scrollTo('range')} className="text-left hover:text-[#6D1A36]">Full Menu</button>
          <button onClick={() => scrollTo('offers')} className="text-left hover:text-[#6D1A36]">Specials</button>
          <button onClick={() => scrollTo('build')} className="text-left hover:text-[#6D1A36]">Build a float</button>
          <button onClick={() => scrollTo('tray')} className="text-left hover:text-[#6D1A36]">Build a tray</button>
          <button onClick={() => scrollTo('order')} className="text-left hover:text-[#6D1A36]">Order</button>
          <button onClick={() => scrollTo('menu')} className="text-left hover:text-[#6D1A36]">Menu Book</button>
          <button onClick={() => scrollTo('melt')} className="text-left hover:text-[#6D1A36]">Cheese Pull</button>
          <span className="text-left font-extrabold opacity-80">Built by Shitesh Khaw</span>
        </div>

        <div className="text-xs sm:text-sm max-w-[230px]">
          <div className="font-extrabold">D'Drinks Café</div>
          <div className="opacity-85 font-medium leading-snug mt-0.5">
            Metro Heights, Mahavir Nagar, Link Rd
          </div>
          <a
            href="tel:9820877442"
            className="inline-block font-extrabold text-[#4A2312] hover:text-[#6D1A36] mt-1 tabular-nums"
          >
            +91 98208 77442
          </a>
        </div>

        <motion.button
          onClick={() => scrollTo('order')}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="bg-[#4A2312] text-[#FBF2DD] px-7 py-3.5 rounded-xl font-extrabold text-sm shadow-[0_5px_0_#240E05]"
        >
          Order now
        </motion.button>
      </div>
    </footer>
  );
};
