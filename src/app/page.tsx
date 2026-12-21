import Intro from '@/components/Intro';
import Header from '@/components/Header';
import Journey from '@/components/Journey';
import TableDrop from '@/components/TableDrop';
import WalkStory from '@/components/WalkStory';
import VillaPlan from '@/components/VillaPlan';
import Process from '@/components/Process';
import FounderPreview from '@/components/FounderPreview';
import Why from '@/components/Why';
import Philosophy from '@/components/Philosophy';
import RealWork from '@/components/RealWork';
import { ORG_LD } from '@/data/site';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import PageTone from '@/components/PageTone';
import { preload } from 'react-dom';
import { HERO_FILM } from '@/lib/journey/film';

export default function Home() {
  // The hero's photo clouds (the page's largest paint) and the film's poster are only put on the page once its script runs,
  // so on a slow phone the browser found them about 4 s late. Preloading them from the head starts them with the page
  // (performance, 2026-12-09). The pictures are unchanged.
  preload('/images/journey/cloud-bank.webp', { as: 'image', fetchPriority: 'high' });
  preload('/images/journey/cloud-deck.webp', { as: 'image', fetchPriority: 'high' });
  preload(HERO_FILM.poster, { as: 'image' });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }} />
      <Intro />
      <Header />
      <main>
        <Journey />
        <TableDrop />
        <Philosophy variant="paper" />
        <WalkStory />
        <VillaPlan />
        <Process />
        <FounderPreview />
        <RealWork />
        <Why />
        <Contact />
      </main>
      <Footer />
      <ScrollReveal />
      <PageTone />
    </>
  );
}
