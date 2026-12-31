import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CAFE_OFFERS, formatINR } from '../data/menu';
import { useOrder } from '../context/OrderContext';
import { CafeGlass } from './CafeGlass';

const Poster: React.FC<{ offer: (typeof CAFE_OFFERS)[number] }> = ({ offer }) => (
  <div className="absolute inset-0 flex flex-col justify-between overflow-hidden" style={{ backgroundColor: offer.bgColor }}>
    <div className="sunburst absolute inset-[-30%] pointer-events-none" />
    <div className="absolute bottom-0 inset-x-0 h-[23%] pointer-events-none" style={{ backgroundColor: offer.stripBg }} />

    <div className="relative z-20 max-w-[1440px] w-full mx-auto pt-24 sm:pt-28 px-6 sm:px-14 flex justify-end">
      <div
        className="border-[3.5px] rounded-[50%] px-7 sm:px-10 py-3 text-center -rotate-3"
        style={{ borderColor: offer.wordColor, color: offer.wordColor }}
      >
        <div className="text-sm font-extrabold line-through opacity-80">{formatINR(offer.oldPrice)}</div>
        <div className="font-dd-fat text-3xl sm:text-[48px] leading-none">{formatINR(offer.price)}</div>
      </div>
    </div>

    <div className="absolute inset-x-0 top-[15%] flex flex-col items-center pointer-events-none z-10 px-4">
      <h2
        className="font-dd-tall uppercase text-center leading-[0.82]"
        style={{ color: offer.wordColor, fontSize: 'clamp(70px, 15vw, 210px)', transform: 'rotate(-1.5deg)' }}
      >
        {offer.headlineTop}
      </h2>
      <h2
        className="font-dd-tall uppercase text-center leading-[0.84]"
        style={{ color: offer.wordColor, fontSize: 'clamp(70px, 15vw, 210px)', transform: 'rotate(1.2deg)' }}
      >
        {offer.headlineBottom}
      </h2>
    </div>

    <div className="relative z-20 flex-1 flex items-end justify-center pb-[12vh] pointer-events-none">
      <CafeGlass liquidColor={offer.liquid} className="w-[155px] sm:w-[215px] h-auto drop-shadow-2xl" />
    </div>
  </div>
);

export const OffersSection: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [nextIdx, setNextIdx] = useState(1);
  const [tearing, setTearing] = useState(false);
  const { addItem } = useOrder();

  const triggerTear = useCallback(
    (target?: number) => {
      if (tearing) return;
      const to = target !== undefined ? (target + CAFE_OFFERS.length) % CAFE_OFFERS.length : (idx + 1) % CAFE_OFFERS.length;
      if (to === idx) return;
      setNextIdx(to);
      setTearing(true);
      window.setTimeout(() => {
        setIdx(to);
        setTearing(false);
      }, 650);
    },
    [idx, tearing]
  );

  useEffect(() => {
    const id = window.setInterval(() => triggerTear(), 9000);
    return () => clearInterval(id);
  }, [triggerTear]);

  const cur = CAFE_OFFERS[idx];
  const nxt = CAFE_OFFERS[nextIdx];

  return (
    <motion.section
      id="offers"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.08}
      onDragEnd={(_, info) => {
        if (info.offset.x < -70) triggerTear(idx + 1);
        else if (info.offset.x > 70) triggerTear(idx - 1);
      }}
      className="relative min-h-[100svh] w-full overflow-hidden select-none bg-[#2C1208] snap-start cursor-grab active:cursor-grabbing"
    >
      <Poster offer={tearing ? nxt : cur} />

      {tearing && (
        <>
          <motion.div initial={{ x: 0 }} animate={{ x: '-58%', rotate: -7 }} transition={{ duration: 0.62 }} className="tear-left absolute inset-0 z-30">
            <Poster offer={cur} />
          </motion.div>
          <motion.div initial={{ x: 0 }} animate={{ x: '58%', rotate: 7 }} transition={{ duration: 0.62 }} className="tear-right absolute inset-0 z-30">
            <Poster offer={cur} />
          </motion.div>
        </>
      )}

      <button
        onClick={() => triggerTear()}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-40 bg-[#FBF2DD] text-[#3A190C] py-6 px-3 rounded-l-lg shadow-2xl font-extrabold text-xs"
        style={{ writingMode: 'vertical-rl' }}
      >
        Tear it off
      </button>

      <div className="absolute bottom-0 inset-x-0 z-40 max-w-[1520px] mx-auto px-5 sm:px-10 pb-6 sm:pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="text-[#FBF2DD] max-w-sm">
          <h3 className="font-dd-fat text-2xl sm:text-3xl leading-none">{cur.title}</h3>
          <p className="text-xs sm:text-sm opacity-90 mt-1">{cur.desc}</p>
        </div>

        <div className="flex items-center justify-center gap-2 order-3 md:order-2">
          {CAFE_OFFERS.map((o, i) => (
            <button
              key={o.id}
              onClick={() => triggerTear(i)}
              className={`w-10 h-12 rounded-lg font-dd-fat text-lg border-2 transition-all ${
                i === idx ? 'scale-110 -rotate-3 border-[#FBF2DD] text-[#FBF2DD]' : 'border-white/30 text-[#FBF2DD]/70'
              }`}
              style={{ backgroundColor: o.bgColor }}
            >
              {o.tabNum}
            </button>
          ))}
        </div>

        <div className="order-2 md:order-3">
          <motion.button
            onClick={() => addItem({ id: cur.id, name: cur.title, price: cur.price, detail: 'Special combo' })}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="px-7 py-4 rounded-xl font-extrabold text-sm shadow-[0_5px_0_rgba(0,0,0,0.3)]"
            style={{ backgroundColor: cur.btnBg, color: cur.btnText }}
          >
            Add special
          </motion.button>
        </div>
      </div>
    </motion.section>
  );
};
