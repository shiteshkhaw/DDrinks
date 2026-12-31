import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, CheckCircle2, Minus, Plus } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { formatINR } from '../data/menu';
import { saveDDrinksOrder } from '../lib/supabase';
import { CafeGlass } from './CafeGlass';

const PREF_OPTIONS = ['Regular', 'Jain', 'Less Ice', 'Extra Cheese', 'Sugarfree', 'Extra Spicy'];

export const OrderPackingSection: React.FC = () => {
  const { items, totalPrice, updateQty, clearCart, addItem } = useOrder();
  const [mode, setMode] = useState<'dine-in' | 'takeaway' | 'delivery'>('takeaway');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferences, setPreferences] = useState<string[]>(['Regular']);
  const [note, setNote] = useState('');
  const [stage, setStage] = useState<'form' | 'packing' | 'packed'>('form');
  const [orderNum, setOrderNum] = useState(108);
  const [ticked, setTicked] = useState(0);
  const [snap, setSnap] = useState<{ items: typeof items; total: number; prefs: string[] }>({
    items: [],
    total: 0,
    prefs: [],
  });

  const togglePref = (p: string) => {
    setPreferences((prev) => {
      if (p === 'Regular') return ['Regular'];
      const cleaned = prev.filter((x) => x !== 'Regular');
      const next = cleaned.includes(p) ? cleaned.filter((x) => x !== p) : [...cleaned, p];
      return next.length ? next : ['Regular'];
    });
  };

  const handlePlace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!items.length) {
      addItem({ id: 'sp-brown-cow', name: 'Brown Cow', price: 179, detail: '300 ml' });
      return;
    }
    const nextNum = 100 + Math.floor(Math.random() * 850);
    setSnap({ items: [...items], total: totalPrice, prefs: [...preferences] });
    setOrderNum(nextNum);
    setTicked(0);
    setStage('packing');

    saveDDrinksOrder({
      order_number: nextNum,
      customer_name: name.trim() || 'Guest',
      phone: phone.trim(),
      note: note.trim(),
      order_mode: mode,
      preferences: [...preferences],
      total_price_inr: totalPrice,
      status: 'confirmed',
      items: items.map((it) => ({
        id: it.id,
        name: it.name,
        qty: it.qty,
        price: it.price,
      })),
    });
  };

  useEffect(() => {
    if (stage !== 'packing') return;
    if (ticked < snap.items.length) {
      const t = window.setTimeout(() => setTicked((c) => c + 1), 360);
      return () => clearTimeout(t);
    }
    const d = window.setTimeout(() => {
      setStage('packed');
      clearCart();
    }, 500);
    return () => clearTimeout(d);
  }, [stage, ticked, snap.items.length, clearCart]);

  const activeItems = stage === 'form' ? items : snap.items;
  const activeTotal = stage === 'form' ? totalPrice : snap.total;

  return (
    <section
      id="order"
      className="wall-texture relative min-h-[100svh] w-full overflow-hidden bg-[#4A2312] text-[#FBF2DD] flex flex-col justify-center py-24 sm:py-28 px-5 sm:px-10 snap-start"
    >
      <div className="leaf-shadows opacity-22" />
      <div className="relative z-10 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        {/* Left: Café Bag & Glass */}
        <div className={`${stage === 'form' ? 'lg:col-span-4' : 'lg:col-span-6'} flex flex-col items-center justify-end min-h-[340px] relative`}>
          <div className="relative z-20 flex flex-col items-center">
            <div className="relative w-[240px] sm:w-[275px] h-[270px] sm:h-[300px] rounded-b-[12px] bg-gradient-to-b from-[#DFBF7A] via-[#C9A457] to-[#9E7B36] shadow-[0_24px_38px_rgba(12,4,0,0.5)] flex flex-col items-center justify-center overflow-hidden">
              <AnimatePresence>
                {stage !== 'form' && (
                  <motion.div
                    initial={{ scaleY: 0, originY: 0 }}
                    animate={{ scaleY: 1 }}
                    className="absolute top-0 inset-x-0 h-[66px] bg-[#B48E44] border-b-2 border-[#7A5B22]/50 z-20"
                  />
                )}
              </AnimatePresence>
              <img src="/images/ddrinks-logo-dark.png" alt="D'Drinks" className="w-40 h-auto object-contain opacity-90" />
              <AnimatePresence>
                {stage === 'packed' && (
                  <motion.div
                    initial={{ scale: 2, rotate: -20, opacity: 0 }}
                    animate={{ scale: 1, rotate: -6, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                    className="absolute top-4 left-1/2 -translate-x-1/2 z-30 w-24 h-24 rounded-full bg-[#3A190C] border-[3px] border-[#D4B46A] shadow-xl flex flex-col items-center justify-center text-[#FBF2DD]"
                  >
                    <span className="text-[7px] font-black tracking-widest uppercase">Sealed · D'Drinks</span>
                    <span className="font-dd-fat text-2xl leading-none my-0.5">{orderNum}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          {stage === 'form' && (
            <CafeGlass liquidColor="#5C2C16" className="hidden sm:block w-28 h-auto absolute right-0 bottom-0 z-30 drop-shadow-2xl" />
          )}
        </div>

        {/* Center: Receipt Slip */}
        <div className={`${stage === 'form' ? 'lg:col-span-4' : 'lg:col-span-6'} flex justify-center`}>
          <div className="receipt-edge bg-[#FBF2DD] text-[#3A190C] w-full max-w-[390px] p-6 sm:p-8 pb-10 shadow-2xl -rotate-[1.2deg]">
            <div className="flex items-center justify-between pb-4 border-b-2 border-[#3A190C]">
              <img src="/images/ddrinks-logo-dark.png" alt="D'Drinks" className="h-8 w-auto" />
              <div className="text-right leading-tight">
                <div className="text-xs font-extrabold opacity-80">{stage === 'packed' ? `Order #${orderNum}` : 'Your order'}</div>
                <div className="text-[10px] font-semibold opacity-60">98208 77442</div>
              </div>
            </div>

            {stage === 'packed' && <h3 className="font-dd-fat text-3xl mt-4 mb-2">All packed.</h3>}

            <div className="divide-y divide-dashed divide-[#3A190C]/20 my-3 max-h-[250px] overflow-y-auto pr-1">
              {activeItems.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-sm font-bold opacity-60">Your slip is empty.</p>
                  <button
                    onClick={() => addItem({ id: 'sp-brown-cow', name: 'Brown Cow', price: 179, detail: '300 ml' })}
                    className="mt-2 text-xs font-extrabold underline text-[#4A2312]"
                  >
                    Add a Brown Cow Float (₹179)
                  </button>
                </div>
              ) : (
                activeItems.map((item, idx) => {
                  const done = stage === 'packed' || idx < ticked;
                  return (
                    <div key={item.id} className="flex items-center justify-between gap-2 py-2.5">
                      <div className="flex items-center gap-2 min-w-0">
                        {stage !== 'form' && (
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${done ? 'border-[#3A190C] text-[#1E563B]' : 'border-[#3A190C]/30 text-transparent'}`}>
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        )}
                        <span className="text-xs sm:text-sm font-extrabold truncate">{item.name}</span>
                      </div>
                      {stage === 'form' && (
                        <div className="flex items-center gap-1 shrink-0">
                          <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded bg-[#EAD7AD] flex items-center justify-center"><Minus className="w-3 h-3" /></button>
                          <span className="text-xs font-extrabold w-4 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded bg-[#EAD7AD] flex items-center justify-center"><Plus className="w-3 h-3" /></button>
                        </div>
                      )}
                      <span className="text-xs sm:text-sm font-extrabold tabular-nums w-14 text-right">{formatINR(item.price * item.qty)}</span>
                    </div>
                  );
                })
              )}
            </div>

            <div className="border-t border-[#3A190C]/20 pt-3 flex items-baseline justify-between">
              <span className="text-xs font-bold uppercase opacity-65">{mode}</span>
              <span className="font-dd-fat text-3xl tabular-nums">{formatINR(activeTotal)}</span>
            </div>

            {/* Preferences echoed right on the café slip */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {(stage === 'form' ? preferences : snap.prefs).map((p) => (
                <span
                  key={p}
                  className="text-[10px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#4A2312]/10 text-[#3A190C]"
                >
                  {p}
                </span>
              ))}
            </div>

            {stage === 'packed' && (
              <div className="mt-4">
                <p className="text-xs font-semibold flex items-center gap-1.5 text-[#1E563B]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Order #{orderNum} is confirmed at D'Drinks!
                </p>
                <button
                  onClick={() => { setStage('form'); setTicked(0); }}
                  className="mt-4 bg-[#4A2312] text-[#FBF2DD] px-6 py-3 rounded-lg font-extrabold text-sm"
                >
                  New order
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Order Form */}
        {stage === 'form' && (
          <form onSubmit={handlePlace} className="lg:col-span-4">
            <h2 className="font-dd-fat text-5xl sm:text-[58px] leading-[0.9] text-[#D4B46A]">
              Where
              <br />
              does it
              <br />
              pour?
            </h2>

            <div className="grid grid-cols-3 gap-2 mt-6">
              {(['dine-in', 'takeaway', 'delivery'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`py-2.5 rounded-lg text-xs font-extrabold capitalize ${
                    mode === m ? 'bg-[#D4B46A] text-[#3A190C]' : 'bg-[#2C1208] text-[#FBF2DD]/80'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-3">
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full h-11 px-4 rounded-lg bg-[#FBF2DD] text-[#3A190C] font-bold text-sm focus:outline-none" />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" className="w-full h-11 px-4 rounded-lg bg-[#FBF2DD] text-[#3A190C] font-bold text-sm focus:outline-none" />

              {/* Preference Selector */}
              <div>
                <label className="text-xs font-extrabold text-[#D4B46A] block mb-1.5">
                  Preference
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {PREF_OPTIONS.map((p) => {
                    const active = preferences.includes(p);
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => togglePref(p)}
                        className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-colors ${
                          active
                            ? 'bg-[#D4B46A] text-[#3A190C]'
                            : 'bg-[#2C1208] text-[#FBF2DD]/80 hover:bg-[#3A190C]'
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>

              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={mode === 'dine-in' ? 'Table number / custom note' : 'Address or custom preference'}
                className="w-full h-11 px-4 rounded-lg bg-[#FBF2DD] text-[#3A190C] font-bold text-sm focus:outline-none"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-5 bg-[#D4B46A] text-[#3A190C] px-8 py-4 rounded-xl font-extrabold text-sm sm:text-base shadow-[0_5px_0_rgba(0,0,0,0.28)]"
            >
              {items.length ? `Place order, ${formatINR(totalPrice)}` : 'Add a float to order'}
            </motion.button>
          </form>
        )}
      </div>
    </section>
  );
};
