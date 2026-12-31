import React, { useEffect, useState } from 'react';
import { OrderProvider } from './context/OrderContext';
import { Preloader } from './components/Preloader';
import { NavBar } from './components/NavBar';
import { HeroFloats } from './components/HeroFloats';
import { FloatBuilder } from './components/FloatBuilder';
import { MenuBook } from './components/MenuBook';
import { RangeSection } from './components/RangeSection';
import { TrayBuilder } from './components/TrayBuilder';
import { MeltingSandwich } from './components/MeltingSandwich';
import { OffersSection } from './components/OffersSection';
import { OrderPackingSection } from './components/OrderPackingSection';
import { FooterPlayground } from './components/FooterPlayground';
import { HERO_FLOATS } from './data/menu';

function DDrinksApp() {
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState('hero');
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const ids = ['hero', 'build', 'menu', 'range', 'tray', 'melt', 'offers', 'order'];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { threshold: 0.35 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const logoVariant: 'light' | 'dark' =
    active === 'hero'
      ? HERO_FLOATS[heroIdx].logoVariant
      : active === 'build' || active === 'tray'
      ? 'dark'
      : 'light';

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <NavBar activeSection={active} logoVariant={logoVariant} />
      <main>
        <HeroFloats onThemeChange={setHeroIdx} />
        <FloatBuilder />
        <MenuBook />
        <RangeSection />
        <TrayBuilder />
        <MeltingSandwich />
        <OffersSection />
        <OrderPackingSection />
      </main>
      <FooterPlayground />
    </div>
  );
}

export default function App() {
  return (
    <OrderProvider>
      <DDrinksApp />
    </OrderProvider>
  );
}
