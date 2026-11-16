import { useEffect } from 'react';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Divisions } from '../components/sections/Divisions';
import { Schedule } from '../components/sections/Schedule';
import { Tickets } from '../components/sections/Tickets';
import { Inscription } from '../components/sections/Inscription';
import { Gallery } from '../components/sections/Gallery';
import { Sponsors } from '../components/sections/Sponsors';
import { FAQ } from '../components/sections/FAQ';
import { Recompenses } from '../components/sections/Recompenses';
import { PlanAcces } from '../components/sections/PlanAcces';
import { Contact } from '../components/sections/Contact';
export function Home() {
  // Arriving from another page (/#tarifs): the anchor didn't exist yet when the browser looked for it.
  useEffect(() => {
    if (!location.hash) return;
    const go = () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    if (document.readyState === 'complete') { go(); return; }
    window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, []);

  return (
    <>
      <Hero />
      <About />
      {/* <Gallery /> */}
      <Recompenses />
      <Schedule />
      <Divisions />
      <Inscription />
      <Tickets />
      <FAQ />
      <PlanAcces />
      <Contact />
      <Sponsors />
    </>
  );
}
