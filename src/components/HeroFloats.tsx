import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HERO_FLOATS, formatINR } from '../data/menu';
import { useOrder } from '../context/OrderContext';
import { CafeGlass } from './CafeGlass';

export const HeroFloats: React.FC<{ onThemeChange?: (idx: number) => void }> = ({ onThemeChange }) => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const { addItem } = useOrder();
  const drink = HERO_FLOATS[index];

  const goTo = (nextIdx: number) => {
    const wrapped = (nextIdx + HERO_FLOATS.length) % HERO_FLOATS.length;
    setDirection(nextIdx > index ? 1 : -1);
    setIndex(wrapped);
    onThemeChange?.(wrapped);
  };

  return (
    <section
      id="hero"
      className="wall-texture relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between transition-colors duration-700 select-none snap-start"
      style={{ backgroundColor: drink.bgColor }}
    >
      <div className="leaf-shadows" />
      <div className="h-20 sm:h-24 shrink-0" />

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={(_, info) => {
          if (info.offset.x < -70) goTo(index + 1);
          else if (info.offset.x > 70) goTo(index - 1);
        }}
        className="relative flex-1 flex items-center justify-center px-4 cursor-grab active:cursor-grabbing z-10"
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={drink.id}
            initial={{ opacity: 0, x: direction * 90 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 90 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[1440px] flex items-center justify-center"
          >
            <h1
              className="font-dd-tall uppercase text-center leading-[0.82] whitespace-nowrap pointer-events-none select-none"
              style={{
                color: drink.wordColor,
                fontSize: drink.bgWord.length > 6 ? 'clamp(68px, 18.5vw, 270px)' : 'clamp(96px, 24vw, 350px)',
              }}
            >
              {drink.bgWord}
            </h1>

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                initial={{ y: -50, scale: 0.92 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="flex items-end justify-center gap-4"
              >
                <CafeGlass
                  liquidColor={drink.liquid}
                  accentColor={drink.accent}
                  scoopColor={drink.scoop}
                  className="w-[190px] sm:w-[270px] md:w-[300px] h-auto drop-shadow-[0_28px_32px_rgba(12,4,0,0.48)]"
                />
                <img
                  src="/images/boat-fries.png"
                  alt=""
                  className="hidden sm:block w-[190px] md:w-[235px] object-contain -ml-10 mb-2 drop-shadow-2xl"
                />
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div className="relative z-20 max-w-[1520px] w-full mx-auto px-5 sm:px-10 pb-7 sm:pb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-sm">
          <div className="font-dd-fat text-4xl sm:text-[46px] leading-none" style={{ color: drink.textColor }}>
            {drink.size}
          </div>
          <p className="mt-1.5 text-sm sm:text-[15px] font-medium opacity-95" style={{ color: drink.textColor }}>
            {drink.caption}
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 sm:gap-5 order-3 md:order-2">
          <button onClick={() => goTo(index - 1)} style={{ color: drink.textColor }} className="p-1.5 opacity-80 hover:opacity-100">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-4 sm:gap-6">
            {HERO_FLOATS.map((f, i) => (
              <button
                key={f.id}
                onClick={() => goTo(i)}
                className="relative pb-2 text-xs sm:text-sm font-extrabold transition-opacity"
                style={{ color: drink.textColor, opacity: i === index ? 1 : 0.6 }}
              >
                {f.shortName}
                {i === index && (
                  <motion.span
                    layoutId="dd-hero-line"
                    className="absolute bottom-0 inset-x-0 h-[3px] rounded-full"
                    style={{ backgroundColor: drink.textColor }}
                  />
                )}
              </button>
            ))}
          </div>
          <button onClick={() => goTo(index + 1)} style={{ color: drink.textColor }} className="p-1.5 opacity-80 hover:opacity-100">
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-5 order-2 md:order-3">
          <span className="font-dd-fat text-3xl sm:text-[42px] tabular-nums" style={{ color: drink.textColor }}>
            {formatINR(drink.price)}
          </span>
          <motion.button
            onClick={() => addItem({ id: drink.id, name: drink.name, price: drink.price, detail: drink.size })}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96, y: 2 }}
            className="px-7 py-4 rounded-xl font-extrabold text-sm sm:text-[15px] shadow-[0_5px_0_rgba(0,0,0,0.22)]"
            style={{ backgroundColor: drink.btnBg, color: drink.btnText }}
          >
            Add to order
          </motion.button>
        </div>
      </div>
    </section>
  );
};
