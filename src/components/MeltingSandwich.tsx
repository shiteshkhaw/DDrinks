import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { formatINR } from '../data/menu';
import { useOrder } from '../context/OrderContext';

const MELT_OPTIONS = [
  {
    id: 'sw-jumbo-melting',
    name: 'Jumbo Melting',
    fullName: 'Jumbo Melting Sandwich',
    price: 199,
    maxCm: 28,
    desc: 'Triple-layer grilled toast stuffed with gooey mozzarella, roasted veggies, and house spice.',
    cheeseTop: '#FFF5D4',
    cheeseMid: '#F4CE6D',
    cheeseEdge: '#C78322',
    crustFrom: '#DF9E46',
    crustTo: '#8C4D14',
    detail: 'Triple-layer cheese pull',
  },
  {
    id: 'sw-veg-cheese-grilled',
    name: 'Veg Cheese Grilled',
    fullName: 'Veg Cheese Grilled Sandwich',
    price: 149,
    maxCm: 22,
    desc: 'Crispy golden toast loaded with garden veggies, molten cheddar, and buttered crust.',
    cheeseTop: '#FFEFA3',
    cheeseMid: '#F4B629',
    cheeseEdge: '#B8720C',
    crustFrom: '#E5AA54',
    crustTo: '#945218',
    detail: 'Grilled · Golden crust',
  },
  {
    id: 'sw-mexican',
    name: 'Mexican Grilled',
    fullName: 'Mexican Grilled Sandwich',
    price: 149,
    maxCm: 24,
    desc: 'Zesty jalapenos, sweet corn, tangy salsa, and a hot stretchy cheese pull.',
    cheeseTop: '#FFF0C2',
    cheeseMid: '#F0A42A',
    cheeseEdge: '#A84B0E',
    crustFrom: '#D68934',
    crustTo: '#7A380C',
    detail: 'Jalapeno, corn & salsa',
  },
];

export const MeltingSandwich: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [pull, setPull] = useState(0.55);
  const [manual, setManual] = useState(false);
  const { addItem } = useOrder();

  const sw = MELT_OPTIONS[selectedIdx];

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      if (!manual) setPull(Math.min(0.95, Math.max(0.08, 0.1 + v * 0.85)));
    });
    return unsub;
  }, [scrollYProgress, manual]);

  const gap = 24 + pull * 130;
  const cm = Math.round(pull * sw.maxCm);

  return (
    <section id="melt" ref={ref} className="relative w-full h-[170vh] bg-[#1E563B] snap-start">
      <div className="cafe-tiles sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between py-24 sm:py-28 px-5 sm:px-10 select-none">
        <div className="leaf-shadows opacity-22" />
        <div className="relative z-10 flex-1 max-w-[1480px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <motion.h2
                key={sw.id}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="font-dd-fat text-[#FBF2DD] text-4xl sm:text-[54px] leading-[0.94]"
              >
                {sw.name.split(' ')[0]}
                <br />
                {sw.name.split(' ').slice(1).join(' ')}
                <br />
                Sandwich.
              </motion.h2>
              <p className="mt-4 text-sm sm:text-[15px] text-[#FBF2DD]/90 max-w-xs">
                {sw.desc}
              </p>

              <div className="mt-5 max-w-[230px]">
                <label className="text-[11px] uppercase tracking-wider font-extrabold text-[#D4B46A] block mb-2">
                  Adjust cheese stretch
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={pull}
                  onChange={(e) => {
                    setManual(true);
                    setPull(parseFloat(e.target.value));
                    window.setTimeout(() => setManual(false), 2200);
                  }}
                  className="w-full accent-[#D4B46A] cursor-pointer"
                />
              </div>
            </div>

            {/* 3 Sandwich Selector Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 mt-7">
              {MELT_OPTIONS.map((opt, idx) => {
                const active = idx === selectedIdx;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedIdx(idx)}
                    className={`px-3.5 py-2.5 rounded-xl text-left transition-all border ${
                      active
                        ? 'bg-[#FBF2DD] text-[#3A190C] border-[#FBF2DD] shadow-lg scale-[1.04]'
                        : 'bg-black/20 text-[#FBF2DD] border-white/15 hover:bg-black/30'
                    }`}
                  >
                    <div className="text-[11px] font-extrabold leading-tight">{opt.name}</div>
                    <div className="text-[10px] font-bold opacity-75 tabular-nums mt-0.5">
                      {formatINR(opt.price)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Sandwich Halves + Tapered Melted Cheese Ribbons */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative flex items-center justify-center h-[260px] w-full">
              {/* Left toast */}
              <div
                className="w-[140px] sm:w-[175px] h-[155px] sm:h-[185px] rounded-l-2xl border-4 border-[#6B370C] shadow-2xl z-20 flex flex-col justify-between p-3 transition-colors duration-300"
                style={{
                  background: `linear-gradient(135deg, ${sw.crustFrom}, ${sw.crustTo})`,
                  transform: `translateX(-${gap / 2}px) rotate(-3deg)`,
                }}
              >
                <div className="h-3 rounded bg-[#F5D376]/60" />
                <div className="h-5 rounded bg-[#4D8F2A]/80" />
                <div className="h-4 rounded bg-[#C92D1E]/85" />
                <div className="h-3 rounded bg-[#F5D376]/60" />
              </div>

              {/* Realistic glossy mozzarella strands */}
              <svg
                viewBox="0 0 220 150"
                className="absolute z-10 h-[155px] pointer-events-none overflow-visible"
                style={{ width: `${gap + 40}px` }}
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id={`sw-mozz-${selectedIdx}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={sw.cheeseEdge} />
                    <stop offset="28%" stopColor={sw.cheeseTop} />
                    <stop offset="55%" stopColor={sw.cheeseMid} />
                    <stop offset="100%" stopColor={sw.cheeseEdge} />
                  </linearGradient>
                  <filter id="sw-shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#0B2216" floodOpacity="0.5" />
                  </filter>
                </defs>
                <g filter="url(#sw-shadow)">
                  {[18, 36, 54, 72, 92, 112, 130].map((y, idx) => {
                    const thick = idx % 2 === 0 ? 9 : 5.5;
                    const mid = idx % 2 === 0 ? 3.2 : 1.7;
                    return (
                      <path
                        key={idx}
                        d={`M 0 ${y - thick} Q 110 ${y - mid} 220 ${y - thick} L 220 ${y + thick} Q 110 ${y + mid} 0 ${y + thick} Z`}
                        fill={`url(#sw-mozz-${selectedIdx})`}
                        opacity={0.94}
                      />
                    );
                  })}
                </g>
              </svg>

              {/* Right toast */}
              <div
                className="w-[140px] sm:w-[175px] h-[155px] sm:h-[185px] rounded-r-2xl border-4 border-[#6B370C] shadow-2xl z-20 flex flex-col justify-between p-3 transition-colors duration-300"
                style={{
                  background: `linear-gradient(225deg, ${sw.crustFrom}, ${sw.crustTo})`,
                  transform: `translateX(${gap / 2}px) rotate(3deg)`,
                }}
              >
                <div className="h-3 rounded bg-[#F5D376]/60" />
                <div className="h-5 rounded bg-[#4D8F2A]/80" />
                <div className="h-4 rounded bg-[#C92D1E]/85" />
                <div className="h-3 rounded bg-[#F5D376]/60" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col lg:items-end lg:text-right">
            <div className="flex items-baseline gap-2">
              <span className="font-dd-fat text-[#FBF2DD] text-6xl sm:text-[78px] leading-none tabular-nums">{cm}</span>
              <span className="font-dd-fat text-[#D4B46A] text-2xl">cm</span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-[#FBF2DD]/80 mt-1">of molten cheese pull</p>
            <div className="mt-8 flex items-center gap-4">
              <span className="font-dd-fat text-3xl text-[#FBF2DD] tabular-nums">{formatINR(sw.price)}</span>
              <motion.button
                onClick={() => addItem({ id: sw.id, name: sw.fullName, price: sw.price, detail: sw.detail })}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="bg-[#D4B46A] text-[#3A190C] px-6 py-4 rounded-xl font-extrabold text-sm shadow-[0_5px_0_rgba(0,0,0,0.28)]"
              >
                Add sandwich
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
