import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MENU_SPREADS, formatINR } from '../data/menu';
import { useOrder } from '../context/OrderContext';
import { CafeGlass } from './CafeGlass';
import { SandwichIllustration, MaggiBowlIllustration } from './FoodIllustrations';

export const MenuBook: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [manualLock, setManualLock] = useState(false);
  const [stamped, setStamped] = useState<Record<string, boolean>>({});
  const { addItem } = useOrder();

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      if (manualLock) return;
      setSpreadIdx(Math.min(MENU_SPREADS.length - 1, Math.max(0, Math.floor(v * MENU_SPREADS.length))));
    });
    return unsub;
  }, [scrollYProgress, manualLock]);

  const spread = MENU_SPREADS[spreadIdx];

  const turnTo = (idx: number) => {
    setManualLock(true);
    setSpreadIdx((idx + MENU_SPREADS.length) % MENU_SPREADS.length);
    window.setTimeout(() => setManualLock(false), 1800);
  };

  const handleAdd = (item: (typeof spread.items)[number]) => {
    addItem({ id: item.id, name: item.name, price: item.price, detail: item.detail });
    setStamped((p) => ({ ...p, [item.id]: true }));
    window.setTimeout(() => setStamped((p) => ({ ...p, [item.id]: false })), 1300);
  };

  return (
    <section id="menu" ref={containerRef} className="relative w-full h-[230vh] bg-[#5E381E] snap-start">
      <div className="wood-table sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between py-20 sm:py-24 px-4">
        <div className="leaf-shadows opacity-20" />

        <div className="relative z-20 flex-1 flex items-center justify-center w-full max-w-[1080px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={spread.id}
              initial={{ opacity: 0.35, rotateY: -8, scale: 0.98 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0.35, rotateY: 8, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="w-full grid grid-cols-1 md:grid-cols-2 rounded-[10px] overflow-hidden shadow-[0_32px_68px_rgba(12,4,0,0.65)] border-x-[6px] border-[#4A2312] bg-[#FBF2DD]"
            >
              {/* Left Cover Spread */}
              <div
                className="relative p-7 sm:p-10 flex flex-col justify-between min-h-[300px] sm:min-h-[520px] overflow-hidden border-r border-[#4A2312]/15"
                style={{ backgroundColor: spread.bg }}
              >
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#4A2312]/70">
                    {spread.subtitle}
                  </span>
                  <h2 className="font-dd-serif font-bold italic text-[#3A190C] text-4xl sm:text-[54px] leading-[1.02] mt-1">
                    {spread.title}
                  </h2>
                </div>

                <div className="flex-1 flex items-center justify-center my-4 relative">
                  {spread.id === 'sandwiches' ? (
                    <SandwichIllustration className="w-[240px] sm:w-[310px] h-auto drop-shadow-2xl" />
                  ) : spread.id === 'fries-maggi' ? (
                    <div className="relative flex items-end justify-center">
                      <MaggiBowlIllustration className="w-[215px] sm:w-[270px] h-auto drop-shadow-2xl z-10" />
                      <img
                        src="/images/boat-fries.png"
                        alt="Crispy Fries"
                        className="w-[105px] sm:w-[130px] object-contain -ml-10 mb-1 drop-shadow-xl z-20"
                      />
                    </div>
                  ) : (
                    <CafeGlass
                      liquidColor={spread.items[0]?.liquidColor || '#5C2C16'}
                      scoopColor={spread.items[0]?.scoopColor || '#FFF5DD'}
                      hasScoop={spread.id !== 'classic-soda'}
                      className="w-[140px] sm:w-[190px] h-auto drop-shadow-2xl"
                    />
                  )}
                </div>

                <p className="text-[#3A190C] text-sm sm:text-base font-extrabold">{spread.tagline}</p>
              </div>

              {/* Right Menu Page */}
              <div className="relative bg-[#FBF2DD] text-[#3A190C] p-6 sm:p-8 flex flex-col min-h-[420px] sm:min-h-[520px]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#3A190C]/65">Tap a dish or drink to add</span>
                  <span className="font-dd-fat text-xl text-[#4A2312]">{spread.pageNum}</span>
                </div>

                <div className="flex-1 divide-y divide-[#4A2312]/10 overflow-y-auto cafe-scroll pr-2 max-h-[420px]">
                  {spread.items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleAdd(item)}
                      className="relative w-full flex items-center justify-between gap-3 py-2.5 text-left hover:bg-[#4A2312]/[0.04] -mx-2 px-2 rounded-lg transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.liquidColor || '#1E563B' }} />
                          <span className="font-extrabold text-sm truncate">{item.name}</span>
                          {item.jain && (
                            <span className="text-[9px] font-black uppercase bg-[#1E563B] text-[#FBF2DD] px-1.5 py-0.5 rounded">
                              Jain
                            </span>
                          )}
                        </div>
                        {item.detail && <div className="text-[11px] opacity-65 pl-4">{item.detail}</div>}
                      </div>
                      <div className="font-dd-fat text-base sm:text-lg tabular-nums shrink-0">{formatINR(item.price)}</div>
                      {stamped[item.id] && (
                        <span className="stamp-animate absolute right-14 top-1/2 -translate-y-1/2 border-2 border-[#4A2312] text-[#4A2312] bg-[#FBF2DD] px-2 py-0.5 rounded text-[10px] font-black tracking-widest">
                          ADDED
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-20 flex items-center justify-center gap-3 sm:gap-5 mt-5 flex-wrap">
          <button onClick={() => turnTo(spreadIdx - 1)} className="text-[#FBF2DD] p-1.5"><ArrowLeft className="w-4 h-4" /></button>
          {MENU_SPREADS.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => turnTo(idx)}
              className={`relative pb-1.5 text-xs sm:text-sm font-extrabold ${idx === spreadIdx ? 'text-[#D4B46A]' : 'text-[#FBF2DD]/60 hover:text-[#FBF2DD]'}`}
            >
              {s.title}
              {idx === spreadIdx && <motion.span layoutId="dd-book-tab" className="absolute bottom-0 inset-x-0 h-[3px] bg-[#D4B46A] rounded-full" />}
            </button>
          ))}
          <button onClick={() => turnTo(spreadIdx + 1)} className="text-[#FBF2DD] p-1.5"><ArrowRight className="w-4 h-4" /></button>
        </div>
      </div>
    </section>
  );
};
