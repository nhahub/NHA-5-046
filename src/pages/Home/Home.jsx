import SectionEight from './Sections/SectionEight';
import SectionOne from './Sections/SectionOne';
import SectionSeven from './Sections/SectionSeven';
import SectionSix from './Sections/SectionSix';
import SectionTwo from './Sections/SectionTwo';
import CategoryNav from '../../components/products/CategoryNav';
import HeroSection from '../Home/Sections/HeroSection';

function Home() {
  return (
    <section>
      <CategoryNav />
      <HeroSection />
      <SectionOne />
      <SectionTwo />

      <h1>Home</h1>
      <SectionSix />
      <SectionSeven />
      <SectionEight />
    </section>
  );
}

export default Home;
