import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { FLOAT_LAYERS, formatINR } from '../data/menu';
import { useOrder } from '../context/OrderContext';

export const FloatBuilder: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(4);
  const [manualLock, setManualLock] = useState(false);
  const { addItem } = useOrder();

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      if (manualLock) return;
      setActiveIdx(Math.min(FLOAT_LAYERS.length - 1, Math.max(0, Math.floor(v * FLOAT_LAYERS.length))));
    });
    return unsub;
  }, [scrollYProgress, manualLock]);

  const totalMl = FLOAT_LAYERS.slice(0, activeIdx + 1).reduce((s, l) => s + l.ml, 0);
  const active = FLOAT_LAYERS[activeIdx];

  const selectLayer = (i: number) => {
    setManualLock(true);
    setActiveIdx(i);
    window.setTimeout(() => setManualLock(false), 1800);
  };

  return (
    <section id="build" ref={containerRef} className="relative w-full h-[195vh] bg-[#E8CFA0] snap-start">
      <div className="wall-texture sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between bg-[#E8CFA0] pt-20 pb-8 sm:pb-10 px-5 sm:px-10">
        <div className="leaf-shadows opacity-18" />

        {/* Giant ml counter cleanly positioned above the glass */}
        <div className="relative z-[2] flex justify-center pointer-events-none select-none shrink-0 mt-1">
          <motion.span
            key={totalMl}
            initial={{ y: -10, opacity: 0.7 }}
            animate={{ y: 0, opacity: 1 }}
            className="font-dd-fat text-[#4A2312] tabular-nums leading-none"
            style={{ fontSize: 'clamp(56px, 11vw, 138px)' }}
          >
            {totalMl} ml
          </motion.span>
        </div>

        {/* Interactive Layered Glass */}
        <div className="relative z-10 flex-1 min-h-0 flex items-center justify-center py-2">
          <div className="relative w-[156px] sm:w-[196px] h-[220px] sm:h-[270px] flex flex-col-reverse items-center justify-start border-x-[6px] border-b-[14px] border-[#FBF2DD]/95 rounded-b-[30px] bg-gradient-to-r from-white/45 via-[#FBF2DD]/20 to-white/40 shadow-[0_22px_34px_rgba(60,26,8,0.28)] overflow-hidden p-1.5">
            {/* Crisp vertical glass reflection streaks */}
            <div className="pointer-events-none absolute left-2.5 top-4 bottom-4 w-2 rounded-full bg-white/45 z-40" />
            <div className="pointer-events-none absolute right-2.5 top-6 bottom-6 w-1 rounded-full bg-white/30 z-40" />
            <div className="pointer-events-none absolute top-0 inset-x-0 h-1.5 bg-white/60" />
            {activeIdx >= 1 && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: '14%' }}
                className="w-full rounded-b-[20px] bg-gradient-to-t from-[#36160A] to-[#6B3318]"
              />
            )}
            {activeIdx >= 2 && (
              <motion.div
                initial={{ y: -120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="w-full h-[14%] flex items-center justify-center gap-2"
              >
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-10 h-8 rounded-lg bg-white/60 border border-white rotate-12" />
                ))}
              </motion.div>
            )}
            {activeIdx >= 3 && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: '38%' }}
                className="w-full bg-gradient-to-t from-[#6E361B] via-[#A96B3A] to-[#C88F52] opacity-90 relative"
              >
                {[20, 45, 70, 82].map((left, i) => (
                  <span
                    key={i}
                    className="fizz-bubble absolute bottom-2 w-2 h-2 rounded-full bg-white/80"
                    style={{ left: `${left}%`, animationDelay: `${i * 0.4}s` }}
                  />
                ))}
              </motion.div>
            )}
            {activeIdx >= 4 && (
              <motion.div
                initial={{ y: -160, scale: 0.7 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                className="w-[82%] h-[20%] rounded-full bg-[#FFF5DE] shadow-inner -mb-2 z-10 border-b-4 border-[#EAD8B5]"
              />
            )}
            {activeIdx >= 5 && (
              <motion.div
                initial={{ opacity: 0, scaleX: 0.4 }}
                animate={{ opacity: 1, scaleX: 1 }}
                className="w-[65%] h-3 rounded-full bg-[#36160A] z-20 -mb-1"
              />
            )}
            {activeIdx >= 6 && (
              <motion.div
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="w-[94%] h-[10%] rounded-full bg-[#FBF2DD] shadow-md z-30"
              />
            )}
          </div>
        </div>

        {/* Bottom HUD — guaranteed room so text never clips */}
        <div className="relative z-20 max-w-[1520px] w-full mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4 shrink-0 pt-2">
          <div className="max-w-md">
            <h2 className="font-dd-fat text-[#3A190C] text-3xl sm:text-[46px] leading-[0.94]">
              Seven pours.
              <br />
              One cold float.
            </h2>
            <p className="mt-2 text-[#3A190C] text-sm sm:text-[15px] font-medium leading-snug">
              <strong className="font-extrabold">{active.name}.</strong> {active.quip}
            </p>
          </div>
          <div className="flex items-center justify-between md:justify-end gap-5">
            <span className="font-dd-fat text-3xl sm:text-[40px] text-[#3A190C] tabular-nums">{formatINR(179)}</span>
            <motion.button
              onClick={() => addItem({ id: 'sp-brown-cow', name: 'Brown Cow', price: 179, detail: '300 ml' })}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96, y: 2 }}
              className="bg-[#4A2312] text-[#FBF2DD] px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl font-extrabold text-sm sm:text-[15px] shadow-[0_5px_0_#240E05]"
            >
              Add Brown Cow Float
            </motion.button>
          </div>
        </div>

        {/* Right Layer List */}
        <div className="hidden md:flex flex-col gap-1 absolute right-8 top-1/2 -translate-y-1/2 z-30 w-[240px]">
          {[...FLOAT_LAYERS].reverse().map((layer) => {
            const orig = FLOAT_LAYERS.findIndex((f) => f.id === layer.id);
            const cur = orig === activeIdx;
            const done = orig <= activeIdx;
            return (
              <button
                key={layer.id}
                onClick={() => selectLayer(orig)}
                className={`flex items-center justify-between px-3 py-1.5 rounded-md text-xs font-bold transition-all text-left ${
                  cur ? 'bg-[#4A2312] text-[#D4B46A] shadow-md scale-[1.03]' : done ? 'text-[#3A190C] hover:bg-[#4A2312]/10' : 'text-[#3A190C]/40'
                }`}
              >
                <span>{layer.name}</span>
                <span className="tabular-nums opacity-85">{layer.ml} ml</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
