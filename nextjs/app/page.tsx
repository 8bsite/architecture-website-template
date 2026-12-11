import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Buildings from '@/components/sections/Buildings';
import Scan from '@/components/sections/Scan';
import Register from '@/components/sections/Register';
import Colours from '@/components/sections/Colours';
import Neighbours from '@/components/sections/Neighbours';
import Floors from '@/components/sections/Floors';
import Studio from '@/components/sections/Studio';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Buildings />
        <Scan />
        <Register />
        <Colours />
        <Neighbours />
        <Floors />
        <Studio />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
