import HeroSection from './Sections/HeroSection';
import SectionEight from './Sections/SectionEight';
import SectionFive from './Sections/SectionFive';
import SectionFour from './Sections/SectionFour';
import SectionOne from './Sections/SectionOne';
import SectionSeven from './Sections/SectionSeven';
import SectionSix from './Sections/SectionSix';
import SectionThree from './Sections/SectionThree';
import SectionTwo from './Sections/SectionTwo';

function Home() {
  return (
    <section>
      <HeroSection />
      <SectionOne />
      <SectionTwo />
      <SectionThree />
      <SectionFour />
      <SectionFive />
      <SectionSix />
      <SectionSeven />
      <SectionEight />
    </section>
  );
}

export default Home;
