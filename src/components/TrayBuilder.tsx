import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatINR } from '../data/menu';
import { useOrder } from '../context/OrderContext';

const TRAY_QUICK_ITEMS = [
  { id: 'sp-brown-cow', name: 'Brown Cow', price: 179, color: '#5A2C16', tag: 'Float' },
  { id: 'df-kala-khatta', name: 'Kaala Khatta', price: 159, color: '#521435', tag: 'Desi' },
  { id: 'fu-blue-bombay', name: 'Blue Bombay', price: 179, color: '#1282A2', tag: 'Fusion' },
  { id: 'cs-0', name: 'Fresh Lime Soda', price: 59, color: '#A8D66E', tag: 'Soda' },
  { id: 'sw-jumbo-melting', name: 'Jumbo Melting', price: 199, color: '#D4A15A', tag: 'Sandwich' },
  { id: 'sw-veg-cheese-grilled', name: 'Veg Cheese Grilled', price: 149, color: '#C68A3E', tag: 'Sandwich' },
  { id: 'fr-peri', name: 'Peri-Peri Fries', price: 99, color: '#D96623', tag: 'Fries' },
  { id: 'mg-corn-cheese', name: 'Corn N Cheese Maggi', price: 169, color: '#E0A81E', tag: 'Maggi' },
  { id: 'mg-paneer-tikka', name: 'Paneer Tikka Maggi', price: 219, color: '#B3431C', tag: 'Maggi' },
];

export const TrayBuilder: React.FC = () => {
  const [tray, setTray] = useState<(typeof TRAY_QUICK_ITEMS)[number][]>([]);
  const { addMultiple } = useOrder();

  const rawPrice = useMemo(() => tray.reduce((s, i) => s + i.price, 0), [tray]);
  const savings = tray.length >= 3 ? Math.round(rawPrice * 0.1) : 0;
  const finalPrice = rawPrice - savings;

  return (
    <section
      id="tray"
      className="wall-texture relative min-h-[100svh] w-full overflow-hidden bg-[#D4B46A] text-[#3A190C] flex flex-col justify-center py-24 sm:py-28 px-5 sm:px-10 snap-start"
    >
      <div className="leaf-shadows opacity-18" />
      <div className="relative z-10 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
        <div className="lg:col-span-4">
          <h2 className="font-dd-fat text-4xl sm:text-[56px] leading-[0.92]">Build a tray.</h2>
          <p className="text-sm sm:text-base font-medium mt-2 mb-6 opacity-85">
            Tap drinks &amp; bites. Three or more unlocks 10% off your tray.
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {TRAY_QUICK_ITEMS.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => setTray((p) => [...p, item])}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.94 }}
                className="bg-[#FBF2DD] rounded-xl p-3 flex flex-col justify-between text-left shadow-md border border-[#4A2312]/10 min-h-[96px]"
              >
                <span className="w-6 h-6 rounded-full shadow-inner" style={{ backgroundColor: item.color }} />
                <div>
                  <div className="text-[11px] font-extrabold leading-tight">{item.name}</div>
                  <div className="text-[11px] font-black opacity-75 tabular-nums mt-0.5">{formatINR(item.price)}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Center Serving Tray */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[400px] min-h-[260px] rounded-[28px] bg-[#4A2312] p-5 shadow-[0_28px_46px_rgba(40,16,4,0.42)] border-4 border-[#6E3B20] flex flex-wrap items-center justify-center gap-2.5">
            {tray.length === 0 ? (
              <span className="text-[#D4B46A]/65 text-sm font-bold text-center">
                Your café tray is empty.<br />Tap items on the left!
              </span>
            ) : (
              <AnimatePresence>
                {tray.map((item, i) => (
                  <motion.div
                    key={`${item.id}-${i}`}
                    initial={{ scale: 0.3, y: -90, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    exit={{ scale: 0.3, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                    className="bg-[#FBF2DD] text-[#3A190C] px-3 py-2 rounded-xl shadow flex items-center gap-2 text-xs font-extrabold"
                  >
                    <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col lg:items-end lg:text-right">
          <div className="font-dd-fat text-5xl sm:text-[64px] leading-none tabular-nums">
            {tray.length} {tray.length === 1 ? 'item' : 'items'}
          </div>
          <p className="mt-2 text-sm font-bold opacity-85">
            {savings > 0 ? `Combo unlocked! You save ${formatINR(savings)}.` : 'Add 3+ items for 10% off.'}
          </p>
          <div className="mt-7 flex items-baseline gap-3">
            {savings > 0 && <span className="font-dd-fat text-2xl line-through opacity-40 tabular-nums">{formatINR(rawPrice)}</span>}
            <span className="font-dd-fat text-4xl tabular-nums">{formatINR(finalPrice)}</span>
          </div>
          <div className="mt-4 flex items-center gap-5">
            <button onClick={() => setTray([])} className="text-sm font-extrabold underline underline-offset-4">
              Clear
            </button>
            <motion.button
              onClick={() => {
                if (!tray.length) return;
                addMultiple(tray.map((t) => ({ id: t.id, name: t.name, price: t.price })));
                setTray([]);
              }}
              disabled={!tray.length}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="bg-[#3A190C] disabled:opacity-40 text-[#FBF2DD] px-7 py-4 rounded-xl font-extrabold text-sm shadow-[0_5px_0_rgba(0,0,0,0.3)]"
            >
              Add all of it
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
