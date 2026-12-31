import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import {
  CLASSIC_FLOATS,
  FRUITY_FLOATS,
  DESI_FLOATS,
  FUSION_FLOATS,
  SODA_SPECIALS,
  CLASSIC_SODAS,
  SANDWICHES,
  FRIES_MUNCHIES,
  MAGGI_ITEMS,
  CafeItem,
  formatINR,
} from '../data/menu';
import { useOrder } from '../context/OrderContext';
import { CafeGlass } from './CafeGlass';
import { SandwichIllustration, MaggiBowlIllustration } from './FoodIllustrations';

type TabKey = 'floats' | 'sodas' | 'sandwiches' | 'munchies' | 'maggi';

const TABS: {
  key: TabKey;
  label: string;
  count: number;
  bg: string;
  accent: string;
  pillBg: string;
  pillText: string;
  tagline: string;
}[] = [
  {
    key: 'floats',
    label: 'Ice Cream Sodas',
    count: SODA_SPECIALS.length + DESI_FLOATS.length + FUSION_FLOATS.length + CLASSIC_FLOATS.length + FRUITY_FLOATS.length,
    bg: '#4A2312',
    accent: '#D4B46A',
    pillBg: '#D4B46A',
    pillText: '#3A190C',
    tagline: 'Chilled 300 ml scoops & house fizzy pours.',
  },
  {
    key: 'sodas',
    label: 'Classic Soda',
    count: CLASSIC_SODAS.length,
    bg: '#155E75',
    accent: '#FBF2DD',
    pillBg: '#FBF2DD',
    pillText: '#155E75',
    tagline: 'Crisp, zero-milk fizz — every flavour ₹59.',
  },
  {
    key: 'sandwiches',
    label: 'Sandwiches',
    count: SANDWICHES.length,
    bg: '#6D1A36',
    accent: '#F5DCB0',
    pillBg: '#F5DCB0',
    pillText: '#4A1226',
    tagline: 'Whole wheat & multigrain bread, grilled golden.',
  },
  {
    key: 'munchies',
    label: 'Fries & Munchies',
    count: FRIES_MUNCHIES.length,
    bg: '#D4B46A',
    accent: '#3A190C',
    pillBg: '#4A2312',
    pillText: '#FBF2DD',
    tagline: 'Hot bowls & crispy bites made for sharing.',
  },
  {
    key: 'maggi',
    label: 'Maggi',
    count: MAGGI_ITEMS.length,
    bg: '#1E563B',
    accent: '#FBF2DD',
    pillBg: '#D4B46A',
    pillText: '#1E563B',
    tagline: 'Steaming street-style bowls. Jain also available.',
  },
];

export const RangeSection: React.FC = () => {
  const [tab, setTab] = useState<TabKey>('floats');
  const { addItem, getQty } = useOrder();
  const cur = TABS.find((t) => t.key === tab)!;

  const renderCard = (item: CafeItem) => {
    const qty = getQty(item.id);
    return (
      <div
        key={item.id}
        onClick={() => addItem({ id: item.id, name: item.name, price: item.price, detail: item.detail })}
        className="group bg-[#FBF2DD] text-[#3A190C] rounded-2xl p-4 sm:p-5 flex flex-col justify-between cursor-pointer shadow-[0_8px_20px_rgba(12,4,0,0.16)] border border-[#4A2312]/10 hover:-translate-y-1 transition-transform min-h-[118px]"
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              {item.liquidColor && (
                <span
                  className="w-3 h-3 rounded-full shrink-0 border border-black/15 shadow-inner"
                  style={{ backgroundColor: item.liquidColor }}
                />
              )}
              <h3 className="font-extrabold text-sm sm:text-[15px] leading-snug">{item.name}</h3>
            </div>
            {item.jain && (
              <span className="text-[9px] font-black uppercase bg-[#1E563B] text-[#FBF2DD] px-1.5 py-0.5 rounded shrink-0">
                Jain
              </span>
            )}
          </div>
          {item.detail && <p className="text-[11px] font-medium text-[#3A190C]/65 mt-1">{item.detail}</p>}
        </div>

        <div className="flex items-center justify-between mt-4 pt-2 border-t border-[#4A2312]/10">
          <span className="font-dd-fat text-lg sm:text-xl tabular-nums">{formatINR(item.price)}</span>
          <button
            type="button"
            className="w-9 h-9 rounded-full bg-[#4A2312] text-[#FBF2DD] flex items-center justify-center font-extrabold text-sm shadow group-hover:scale-105 transition-transform"
            aria-label={`Add ${item.name}`}
          >
            {qty > 0 ? qty : <Plus className="w-4 h-4 stroke-[3]" />}
          </button>
        </div>
      </div>
    );
  };

  return (
    <section
      id="range"
      className="wall-texture relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-center py-24 sm:py-28 px-4 sm:px-8 transition-colors duration-500 snap-start"
      style={{ backgroundColor: cur.bg }}
    >
      <div className="leaf-shadows opacity-18" />

      <div className="relative z-10 max-w-[1380px] w-full mx-auto">
        {/* Clean Header Row: Title + Appetizing Category Visual */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
          <div>
            <h2
              className="font-dd-fat text-4xl sm:text-[54px] leading-none tracking-[-0.02em]"
              style={{ color: cur.accent }}
            >
              {cur.label}
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] font-medium opacity-85" style={{ color: cur.accent }}>
              {cur.tagline}
            </p>
          </div>

          <div className="hidden md:flex items-center justify-end h-20">
            {tab === 'sandwiches' ? (
              <SandwichIllustration className="w-32 h-auto drop-shadow-xl" />
            ) : tab === 'maggi' ? (
              <MaggiBowlIllustration className="w-28 h-auto drop-shadow-xl" />
            ) : tab === 'munchies' ? (
              <img src="/images/boat-fries.png" alt="" className="w-28 object-contain drop-shadow-xl" />
            ) : (
              <CafeGlass
                liquidColor={tab === 'sodas' ? '#4CC5E8' : '#5C2C16'}
                hasScoop={tab !== 'sodas'}
                className="w-16 h-auto drop-shadow-xl"
              />
            )}
          </div>
        </div>

        {/* Single-Line Pill Tab Bar (zero messy wrapping) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-7 no-scrollbar">
          {TABS.map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all shrink-0 shadow-sm ${
                  active ? 'scale-[1.03] shadow-md' : 'bg-black/15 hover:bg-black/25'
                }`}
                style={{
                  backgroundColor: active ? cur.pillBg : undefined,
                  color: active ? cur.pillText : cur.accent,
                }}
              >
                {t.label}{' '}
                <span className="opacity-65 ml-1 tabular-nums text-[11px]">{t.count}</span>
              </button>
            );
          })}
        </div>

        {/* Organized Menu Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {tab === 'floats' ? (
              <div className="space-y-8">
                {[
                  { title: 'Soda Shop Specials', items: SODA_SPECIALS },
                  { title: 'Desi & Fusion Flavours', items: [...DESI_FLOATS, ...FUSION_FLOATS] },
                  { title: 'Classic Flavours', items: CLASSIC_FLOATS },
                  { title: 'Fruity Flavours', items: FRUITY_FLOATS },
                ].map((group) => (
                  <div key={group.title}>
                    <h3 className="text-xs uppercase tracking-[0.18em] font-extrabold text-[#D4B46A] mb-3 opacity-90">
                      {group.title}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                      {group.items.map(renderCard)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {tab === 'sodas' && CLASSIC_SODAS.map(renderCard)}
                {tab === 'sandwiches' && SANDWICHES.map(renderCard)}
                {tab === 'munchies' && FRIES_MUNCHIES.map(renderCard)}
                {tab === 'maggi' && MAGGI_ITEMS.map(renderCard)}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
