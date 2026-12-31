import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 1450);
    const t3 = setTimeout(onComplete, 1950);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: phase >= 2 ? 0 : 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] bg-[#D4B46A] flex flex-col items-center justify-center pointer-events-none"
    >
      <motion.div
        initial={{ scale: 0.78, opacity: 0, y: 18 }}
        animate={
          phase >= 2
            ? { scale: 0.32, x: '-42vw', y: '-43vh', opacity: 0.85 }
            : { scale: 1, opacity: 1, y: 0 }
        }
        transition={{ duration: 0.55, ease: [0.34, 1.15, 0.64, 1] }}
        className="flex flex-col items-center"
      >
        <img
          src="/images/ddrinks-logo-dark.png"
          alt="D'Drinks"
          className="w-[240px] sm:w-[320px] h-auto object-contain"
        />
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: phase >= 1 ? 1 : 0, y: 0 }}
          className="mt-4 text-xs sm:text-sm font-extrabold tracking-[0.22em] uppercase text-[#4A2312]"
        >
          Ice Cream Sodas · Sandwiches · Maggi
        </motion.p>
      </motion.div>
    </motion.div>
  );
};
