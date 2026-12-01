import HeroSection from './Sections/HeroSection';
import SectionEight from './Sections/SectionEight';
import SectionOne from './Sections/SectionOne';
import SectionSeven from './Sections/SectionSeven';
import SectionSix from './Sections/SectionSix';
import SectionTwo from './Sections/SectionTwo';
import CategoryNav from '../../components/products/CategoryNav';

function Home() {
  return (
    <section>
      <CategoryNav />
      <HeroSection />
      <SectionOne />
      <SectionTwo />
      <SectionSix />
      <SectionSeven />
      <SectionEight />
    </section>
  );
}

export default Home;
